import List          "mo:core/List";
import Map           "mo:core/Map";
import Time          "mo:core/Time";
import Compliance    "../types/compliance";
import Common        "../types/common";
import ComplianceLib "../lib/compliance";

// Payments (Stripe) domain public API mixin.
// Stripe integration via IC HTTP outcalls (management canister).
// Injected state: paymentRecords, nextPaymentId, roles.
mixin (
  paymentRecords : List.List<Compliance.PaymentRecord>,
  nextPaymentId  : Common.Counter,
  roles          : Map.Map<Common.ClientId, Common.Role>
) {

  // ─── IC Management Canister HTTP outcalls ─────────────────────────────────
  type HttpHeader = { name : Text; value : Text };
  type HttpMethod = { #get; #post; #head };
  type HttpTransformArg = { response : HttpResponse; context : Blob };
  type HttpResponse = {
    status  : Nat;
    headers : [HttpHeader];
    body    : Blob;
  };
  type HttpRequest = {
    url                : Text;
    max_response_bytes : ?Nat64;
    headers            : [HttpHeader];
    body               : ?Blob;
    method             : HttpMethod;
    transform          : ?{ function : shared query HttpTransformArg -> async HttpResponse; context : Blob };
  };

  let ic = actor "aaaaa-aa" : actor {
    http_request : shared HttpRequest -> async HttpResponse;
  };

  let stripeBaseUrl : Text = "https://api.stripe.com/v1";
  // Stripe secret key — set via setStripeKey by an admin after deployment
  var stripeKey : Text = "";

  /// Set the Stripe secret key. Admin only.
  public shared ({ caller }) func setStripeKey(key : Text) : async () {
    switch (roles.get(caller)) {
      case (?#admin) stripeKey := key;
      case _ {};
    };
  };

  // ─── Internal helpers ─────────────────────────────────────────────────────

  func authHeader() : HttpHeader {
    { name = "Authorization"; value = "Bearer " # stripeKey }
  };

  func ctHeader() : HttpHeader {
    { name = "Content-Type"; value = "application/x-www-form-urlencoded" }
  };

  // Minimal JSON string field extractor for Stripe API responses.
  // Finds "field":"value" pattern and returns the value text.
  func extractJsonField(body : Blob, field : Text) : ?Text {
    switch (body.decodeUtf8()) {
      case null { null };
      case (?bodyText) {
        let needle = "\"" # field # "\":\"";
        // Split on needle; second segment starts with the value
        let parts = bodyText.split(#text needle);
        var result : ?Text = null;
        var isFirst = true;
        parts.forEach(func(part : Text) {
          if (not isFirst and result == null) {
            // The value ends at the first unescaped double-quote
            let valueParts = part.split(#text "\"");
            var gotFirst = false;
            valueParts.forEach(func(vp : Text) {
              if (not gotFirst) {
                result := ?vp;
                gotFirst := true;
              };
            });
          };
          isFirst := false;
        });
        result
      };
    }
  };

  // ─── Public API ───────────────────────────────────────────────────────────

  /// Create a Stripe PaymentIntent for a job.
  /// amountInPaise is the smallest INR unit (paise). Stripe accepts this directly.
  /// Returns the Stripe clientSecret string for frontend SDK confirmation.
  public shared ({ caller }) func createPaymentIntent(jobId : Common.JobId, amountInPaise : Nat) : async Common.ApiResult<Text> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    switch (role) {
      case (#technician) return #err("Forbidden: technicians cannot initiate payments");
      case _ {};
    };
    if (stripeKey == "") { return #err("Stripe key not configured") };

    let reqBody =
      "amount=" # amountInPaise.toText()
      # "&currency=inr"
      # "&payment_method_types[]=card"
      # "&metadata[jobId]=" # jobId.toText()
      # "&metadata[platform]=AIEC"
      # "&metadata[dpdpaConsent]=true";

    let req : HttpRequest = {
      url                = stripeBaseUrl # "/payment_intents";
      max_response_bytes = ?4_096;
      headers            = [authHeader(), ctHeader()];
      body               = ?reqBody.encodeUtf8();
      method             = #post;
      transform          = null;
    };

    try {
      let resp = await ic.http_request(req);
      if (resp.status >= 200 and resp.status < 300) {
        switch (extractJsonField(resp.body, "client_secret")) {
          case null { #err("Stripe response missing client_secret") };
          case (?cs) {
            let now = Time.now();
            let pid = nextPaymentId.value;
            nextPaymentId.value += 1;
            let stripeId = switch (extractJsonField(resp.body, "id")) {
              case null  { "pi_unknown_" # jobId.toText() };
              case (?id) { id };
            };
            // Record in #pending state — confirmPayment transitions to #captured
            ignore ComplianceLib.recordPayment(paymentRecords, pid, jobId, stripeId, amountInPaise, now);
            #ok(cs)
          };
        }
      } else {
        let errMsg = switch (extractJsonField(resp.body, "message")) {
          case null   { "Stripe error: HTTP " # resp.status.toText() };
          case (?msg) { "Stripe error: " # msg };
        };
        #err(errMsg)
      }
    } catch (_) {
      #err("HTTP outcall to Stripe failed — check cycle balance and transform function")
    }
  };

  /// Confirm a payment after Stripe webhook or client-side confirmation.
  /// Finds the pending record by stripePaymentId and transitions it to #captured.
  public shared ({ caller }) func confirmPayment(stripePaymentId : Text) : async Common.ApiResult<Compliance.PaymentRecord> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    switch (role) {
      case (#technician) return #err("Forbidden");
      case _ {};
    };
    let now = Time.now();
    // Find and update in place
    switch (ComplianceLib.patchPaymentByStripeId(paymentRecords, stripePaymentId, #captured, now)) {
      case null  { #err("Payment record not found: " # stripePaymentId) };
      case (?updated) { #ok(updated) };
    };
  };

  /// Trigger a Stripe payout to a technician's bank account via Stripe Payouts API.
  /// Admin only. In production, pair with technician's Stripe connected account ID.
  public shared ({ caller }) func createPayout(techId : Common.TechId, amountInPaise : Nat) : async Common.ApiResult<Text> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    if (role != #admin) return #err("Forbidden: admin only");
    if (stripeKey == "") { return #err("Stripe key not configured") };

    let idempotencyKey = "payout-" # techId.toText() # "-" # Time.now().toText();
    let reqBody =
      "amount=" # amountInPaise.toText()
      # "&currency=inr"
      # "&metadata[techId]=" # techId.toText()
      # "&metadata[platform]=AIEC";

    let req : HttpRequest = {
      url                = stripeBaseUrl # "/payouts";
      max_response_bytes = ?4_096;
      headers            = [
        authHeader(),
        ctHeader(),
        { name = "Idempotency-Key"; value = idempotencyKey },
      ];
      body               = ?reqBody.encodeUtf8();
      method             = #post;
      transform          = null;
    };

    try {
      let resp = await ic.http_request(req);
      if (resp.status >= 200 and resp.status < 300) {
        switch (extractJsonField(resp.body, "id")) {
          case null     { #err("Stripe payout response missing id") };
          case (?payId) { #ok(payId) };
        }
      } else {
        let errMsg = switch (extractJsonField(resp.body, "message")) {
          case null   { "Stripe payout error: HTTP " # resp.status.toText() };
          case (?msg) { "Stripe payout error: " # msg };
        };
        #err(errMsg)
      }
    } catch (_) {
      #err("HTTP outcall to Stripe failed")
    }
  };
}
