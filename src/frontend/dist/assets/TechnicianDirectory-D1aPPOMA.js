import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, F as useComposedRefs, P as Check, a as cn, p as useTechnicians, U as Users, B as Badge, S as Shield, b as Button, z as ChevronDown, X, y as Skeleton } from "./index-nmFlYhny.js";
import { b as Presence, P as Primitive, a as useControllableState, c as composeEventHandlers, i as usePrevious, h as useSize, e as createContextScope, C as ChevronUp } from "./index-wKXSblY0.js";
import { t as technicians, T as TechnicianAvailability, j as jobs } from "./mockData-BTHBMqws.js";
import { A as Award, S as Search } from "./search-B6732tc0.js";
import { I as IndianRupee } from "./indian-rupee-CrARoihV.js";
import { F as Funnel } from "./funnel-tnW05P_M.js";
import { M as MapPin } from "./map-pin-C7-FpPuK.js";
import { D as Download } from "./download-CDOJSE6B.js";
import { P as Phone } from "./phone-DcCT5kDs.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
var CHECKBOX_NAME = "Checkbox";
var [createCheckboxContext] = createContextScope(CHECKBOX_NAME);
var [CheckboxProviderImpl, useCheckboxContext] = createCheckboxContext(CHECKBOX_NAME);
function CheckboxProvider(props) {
  const {
    __scopeCheckbox,
    checked: checkedProp,
    children,
    defaultChecked,
    disabled,
    form,
    name,
    onCheckedChange,
    required,
    value = "on",
    // @ts-expect-error
    internal_do_not_use_render
  } = props;
  const [checked, setChecked] = useControllableState({
    prop: checkedProp,
    defaultProp: defaultChecked ?? false,
    onChange: onCheckedChange,
    caller: CHECKBOX_NAME
  });
  const [control, setControl] = reactExports.useState(null);
  const [bubbleInput, setBubbleInput] = reactExports.useState(null);
  const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
  const isFormControl = control ? !!form || !!control.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    true
  );
  const context = {
    checked,
    disabled,
    setChecked,
    control,
    setControl,
    name,
    form,
    value,
    hasConsumerStoppedPropagationRef,
    required,
    defaultChecked: isIndeterminate(defaultChecked) ? false : defaultChecked,
    isFormControl,
    bubbleInput,
    setBubbleInput
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CheckboxProviderImpl,
    {
      scope: __scopeCheckbox,
      ...context,
      children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
    }
  );
}
var TRIGGER_NAME = "CheckboxTrigger";
var CheckboxTrigger = reactExports.forwardRef(
  ({ __scopeCheckbox, onKeyDown, onClick, ...checkboxProps }, forwardedRef) => {
    const {
      control,
      value,
      disabled,
      checked,
      required,
      setControl,
      setChecked,
      hasConsumerStoppedPropagationRef,
      isFormControl,
      bubbleInput
    } = useCheckboxContext(TRIGGER_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setControl);
    const initialCheckedStateRef = reactExports.useRef(checked);
    reactExports.useEffect(() => {
      const form = control == null ? void 0 : control.form;
      if (form) {
        const reset = () => setChecked(initialCheckedStateRef.current);
        form.addEventListener("reset", reset);
        return () => form.removeEventListener("reset", reset);
      }
    }, [control, setChecked]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": isIndeterminate(checked) ? "mixed" : checked,
        "aria-required": required,
        "data-state": getState(checked),
        "data-disabled": disabled ? "" : void 0,
        disabled,
        value,
        ...checkboxProps,
        ref: composedRefs,
        onKeyDown: composeEventHandlers(onKeyDown, (event) => {
          if (event.key === "Enter") event.preventDefault();
        }),
        onClick: composeEventHandlers(onClick, (event) => {
          setChecked((prevChecked) => isIndeterminate(prevChecked) ? true : !prevChecked);
          if (bubbleInput && isFormControl) {
            hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
            if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
          }
        })
      }
    );
  }
);
CheckboxTrigger.displayName = TRIGGER_NAME;
var Checkbox$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCheckbox,
      name,
      checked,
      defaultChecked,
      required,
      disabled,
      value,
      onCheckedChange,
      form,
      ...checkboxProps
    } = props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckboxProvider,
      {
        __scopeCheckbox,
        checked,
        defaultChecked,
        disabled,
        required,
        onCheckedChange,
        name,
        form,
        value,
        internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxTrigger,
            {
              ...checkboxProps,
              ref: forwardedRef,
              __scopeCheckbox
            }
          ),
          isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxBubbleInput,
            {
              __scopeCheckbox
            }
          )
        ] })
      }
    );
  }
);
Checkbox$1.displayName = CHECKBOX_NAME;
var INDICATOR_NAME = "CheckboxIndicator";
var CheckboxIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCheckbox, forceMount, ...indicatorProps } = props;
    const context = useCheckboxContext(INDICATOR_NAME, __scopeCheckbox);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Presence,
      {
        present: forceMount || isIndeterminate(context.checked) || context.checked === true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.span,
          {
            "data-state": getState(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...indicatorProps,
            ref: forwardedRef,
            style: { pointerEvents: "none", ...props.style }
          }
        )
      }
    );
  }
);
CheckboxIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "CheckboxBubbleInput";
var CheckboxBubbleInput = reactExports.forwardRef(
  ({ __scopeCheckbox, ...props }, forwardedRef) => {
    const {
      control,
      hasConsumerStoppedPropagationRef,
      checked,
      defaultChecked,
      required,
      disabled,
      name,
      value,
      form,
      bubbleInput,
      setBubbleInput
    } = useCheckboxContext(BUBBLE_INPUT_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = bubbleInput;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      const bubbles = !hasConsumerStoppedPropagationRef.current;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        input.indeterminate = isIndeterminate(checked);
        setChecked.call(input, isIndeterminate(checked) ? false : checked);
        input.dispatchEvent(event);
      }
    }, [bubbleInput, prevChecked, checked, hasConsumerStoppedPropagationRef]);
    const defaultCheckedRef = reactExports.useRef(isIndeterminate(checked) ? false : checked);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: defaultChecked ?? defaultCheckedRef.current,
        required,
        disabled,
        name,
        value,
        form,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
CheckboxBubbleInput.displayName = BUBBLE_INPUT_NAME;
function isFunction(value) {
  return typeof value === "function";
}
function isIndeterminate(checked) {
  return checked === "indeterminate";
}
function getState(checked) {
  return isIndeterminate(checked) ? "indeterminate" : checked ? "checked" : "unchecked";
}
function Checkbox({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Checkbox$1,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CheckboxIndicator,
        {
          "data-slot": "checkbox-indicator",
          className: "flex items-center justify-center text-current transition-none",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" })
        }
      )
    }
  );
}
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
function mapBackendAvailability(avail) {
  switch (avail) {
    case "available":
      return TechnicianAvailability.AVAILABLE;
    case "onJob":
      return TechnicianAvailability.ON_JOB;
    case "offDuty":
    case "onLeave":
      return TechnicianAvailability.OFFLINE;
    default:
      return TechnicianAvailability.OFFLINE;
  }
}
function mapCertLevel(level) {
  switch (level) {
    case "is17900Expert":
      return "Level 3";
    case "is17900Advanced":
      return "Level 2";
    case "is17900Basic":
      return "Level 1";
    default:
      return "Level 1";
  }
}
function adaptBackendTechnician(bt) {
  const now = Date.now();
  const certMs = bt.certificationLevel === "is17900Expert" ? 730 : bt.certificationLevel === "is17900Advanced" ? 548 : 365;
  const certExpiry = new Date(now + certMs * 864e5).toISOString();
  return {
    id: String(bt.id),
    name: bt.name,
    phone: bt.mobile,
    city: bt.city,
    skills: bt.skills,
    certifications: [`IS 17900 ${mapCertLevel(bt.certificationLevel)}`],
    rating: Number(bt.rating) / 100,
    // backend stores rating * 100
    totalJobs: 0,
    // not available from backend listing
    earningsMonth: Number(bt.earnings.pending) / 100,
    earningsTotal: Number(bt.earnings.total) / 100,
    certificationStatus: bt.certificationLevel === "none" ? "EXPIRED" : "ACTIVE",
    certExpiry,
    available: bt.availability === "available",
    availability: mapBackendAvailability(bt.availability),
    latitude: 0,
    longitude: 0,
    joiningDate: (/* @__PURE__ */ new Date()).toISOString(),
    panNumber: "—"
  };
}
const NOW = /* @__PURE__ */ new Date("2026-04-15T00:00:00Z");
const YEAR_START = /* @__PURE__ */ new Date("2026-01-01T00:00:00Z");
const jobsByTechnician = jobs.reduce((acc, job) => {
  if (job.technicianId) {
    const list = acc.get(job.technicianId) || [];
    list.push(job);
    acc.set(job.technicianId, list);
  }
  return acc;
}, /* @__PURE__ */ new Map());
function getCertStatus(expiry) {
  const exp = new Date(expiry);
  const daysLeft = Math.floor(
    (exp.getTime() - NOW.getTime()) / (1e3 * 60 * 60 * 24)
  );
  if (daysLeft < 0) return "Expired";
  if (daysLeft <= 30) return "Expiring Soon";
  return "Valid";
}
function getCertLevel(tech) {
  const num = Number.parseInt(tech.id.replace(/\D/g, "").slice(-3) || "0", 10);
  if (tech.totalJobs >= 280 || num % 5 === 0) return "Level 3";
  if (tech.totalJobs >= 160 || num % 3 === 0) return "Level 2";
  return "Level 1";
}
function getEarningsYTD(techId) {
  return (jobsByTechnician.get(techId) || []).filter((j) => j.completedAt && new Date(j.completedAt) >= YEAR_START).reduce((sum, j) => sum + j.financials.technicianPayout, 0);
}
function getLastJobDate(techId) {
  var _a;
  const techJobsSorted = (jobsByTechnician.get(techId) || []).filter((j) => j.completedAt).sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );
  return ((_a = techJobsSorted[0]) == null ? void 0 : _a.completedAt) ?? null;
}
function getLastTenJobs(techId) {
  return [...jobsByTechnician.get(techId) || []].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 10);
}
function getRenewalHistory(tech) {
  const exp = new Date(tech.certExpiry);
  return [
    {
      issue: new Date(
        exp.getFullYear() - 3,
        exp.getMonth(),
        1
      ).toLocaleDateString("en-IN"),
      expiry: new Date(
        exp.getFullYear() - 2,
        exp.getMonth(),
        1
      ).toLocaleDateString("en-IN")
    },
    {
      issue: new Date(
        exp.getFullYear() - 2,
        exp.getMonth(),
        1
      ).toLocaleDateString("en-IN"),
      expiry: new Date(
        exp.getFullYear() - 1,
        exp.getMonth(),
        1
      ).toLocaleDateString("en-IN")
    },
    {
      issue: new Date(
        exp.getFullYear() - 1,
        exp.getMonth(),
        1
      ).toLocaleDateString("en-IN"),
      expiry: new Date(exp.getFullYear(), exp.getMonth(), 1).toLocaleDateString(
        "en-IN"
      )
    }
  ];
}
const PROFICIENCY_MAP = {
  Otis: "Expert",
  KONE: "Expert",
  Schindler: "Intermediate",
  Mitsubishi: "Intermediate",
  ThyssenKrupp: "Intermediate",
  Hydraulic: "Expert",
  Freight: "Intermediate",
  MRL: "Expert"
};
function getSkillLastUsed(skill, techJobs) {
  var _a;
  const match = techJobs.find(
    (j) => {
      var _a2;
      return (_a2 = j.description) == null ? void 0 : _a2.toLowerCase().includes(skill.toLowerCase());
    }
  );
  if (match == null ? void 0 : match.completedAt)
    return new Date(match.completedAt).toLocaleDateString("en-IN");
  if ((_a = techJobs[0]) == null ? void 0 : _a.completedAt)
    return new Date(techJobs[0].completedAt).toLocaleDateString("en-IN");
  return "—";
}
function enrichTechnicians(list) {
  return list.map((t) => {
    const techJobs = getLastTenJobs(t.id);
    return {
      ...t,
      certStatus: getCertStatus(t.certExpiry),
      certLevel: getCertLevel(t),
      earningsYTD: getEarningsYTD(t.id) || t.earningsMonth,
      lastJobDate: getLastJobDate(t.id),
      techJobs
    };
  });
}
const enrichedMock = enrichTechnicians(technicians);
const ALL_SKILLS = Array.from(
  new Set(technicians.flatMap((t) => t.skills))
).sort();
function StatCard({
  label,
  value,
  sub,
  color,
  icon: Icon
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg p-4 flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "h-9 w-9 rounded-md flex items-center justify-center shrink-0",
          color
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono uppercase tracking-wide", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-display font-bold text-foreground leading-tight", children: value }),
      sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono mt-0.5", children: sub })
    ] })
  ] });
}
function CertBadge({ status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Badge,
    {
      variant: "outline",
      className: cn(
        "text-[10px] font-mono px-1.5 py-0.5",
        status === "Valid" && "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
        status === "Expiring Soon" && "bg-amber-500/10 text-amber-400 border-amber-500/25",
        status === "Expired" && "bg-red-500/10 text-red-400 border-red-500/25"
      ),
      children: [
        status === "Valid" && "✓ ",
        status === "Expiring Soon" && "⚠ ",
        status === "Expired" && "✗ ",
        status
      ]
    }
  );
}
function AvailabilityBadge({ avail }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Badge,
    {
      variant: "outline",
      className: cn(
        "text-[10px] font-mono px-1.5 py-0.5",
        avail === TechnicianAvailability.AVAILABLE && "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
        avail === TechnicianAvailability.ON_JOB && "bg-sky-500/10 text-sky-400 border-sky-500/25",
        avail === TechnicianAvailability.OFFLINE && "bg-muted text-muted-foreground border-border"
      ),
      children: [
        avail === TechnicianAvailability.AVAILABLE && "● Available",
        avail === TechnicianAvailability.ON_JOB && "● On Job",
        avail === TechnicianAvailability.OFFLINE && "○ Offline"
      ]
    }
  );
}
function DetailPanel({
  tech,
  onClose
}) {
  const renewalHistory = getRenewalHistory(tech);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { "data-ocid": `technician.detail.${tech.id}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 8, className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/20 border-t border-b border-border animate-slide-up", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-display font-semibold text-foreground", children: "IS 17900 Certification" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono uppercase mb-1", children: "Level" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "bg-primary/10 text-primary border-primary/30 font-mono text-[10px]",
                children: tech.certLevel
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono uppercase mb-1", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CertBadge, { status: tech.certStatus })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono uppercase mb-1", children: "Issued" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-foreground", children: new Date(
              new Date(tech.certExpiry).setFullYear(
                new Date(tech.certExpiry).getFullYear() - 1
              )
            ).toLocaleDateString("en-IN") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono uppercase mb-1", children: "Expires" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "text-xs font-mono",
                  tech.certStatus === "Expired" ? "text-red-400" : tech.certStatus === "Expiring Soon" ? "text-amber-400" : "text-emerald-400"
                ),
                children: new Date(tech.certExpiry).toLocaleDateString("en-IN")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono uppercase mb-2", children: "Renewal History" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: renewalHistory.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between text-[11px] font-mono px-2 py-1.5 rounded bg-muted/40 border border-border",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                  "Issued ",
                  h.issue
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                  "→ ",
                  h.expiry
                ] })
              ]
            },
            `${h.issue}-${h.expiry}`
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-display font-semibold text-foreground", children: "Skills Matrix" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-[11px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left text-muted-foreground font-mono uppercase tracking-wide pb-2", children: "Skill" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left text-muted-foreground font-mono uppercase tracking-wide pb-2", children: "Proficiency" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right text-muted-foreground font-mono uppercase tracking-wide pb-2", children: "Last Used" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: tech.skills.map((skill) => {
            const prof = PROFICIENCY_MAP[skill] ?? (tech.totalJobs > 200 ? "Expert" : "Intermediate");
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 font-mono text-foreground", children: skill }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "px-1.5 py-0.5 rounded text-[10px] font-mono",
                    prof === "Expert" && "bg-emerald-500/10 text-emerald-400",
                    prof === "Intermediate" && "bg-sky-500/10 text-sky-400",
                    prof === "Beginner" && "bg-muted text-muted-foreground"
                  ),
                  children: prof
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-right text-muted-foreground font-mono", children: getSkillLastUsed(skill, tech.techJobs) })
            ] }, skill);
          }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 pt-4 border-t border-border space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h5", { className: "text-[11px] text-muted-foreground font-mono uppercase tracking-wide", children: "Contact" }),
          [
            { icon: Phone, val: tech.phone },
            { icon: MapPin, val: tech.city }
          ].map(({ icon: Icon, val }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 text-xs text-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3 w-3 text-muted-foreground shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: val })
              ]
            },
            val
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilityBadge, { avail: tech.availability }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-display font-semibold text-foreground", children: "Earnings History" })
        ] }),
        tech.techJobs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono", children: "No jobs linked to this technician." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto max-h-72", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-[11px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left text-muted-foreground font-mono pb-2 pr-2", children: "Job #" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left text-muted-foreground font-mono pb-2 pr-2", children: "Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left text-muted-foreground font-mono pb-2 pr-2", children: "Building" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right text-muted-foreground font-mono pb-2 pr-2", children: "Base (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right text-muted-foreground font-mono pb-2 pr-2", children: "Comm %" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right text-muted-foreground font-mono pb-2", children: "Payout (₹)" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: tech.techJobs.map((j) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-2 font-mono text-primary truncate max-w-[80px]", children: j.jobNumber.split("-").slice(-1)[0] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-2 font-mono text-muted-foreground whitespace-nowrap", children: j.completedAt ? new Date(j.completedAt).toLocaleDateString(
              "en-IN"
            ) : new Date(j.createdAt).toLocaleDateString(
              "en-IN"
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-2 text-foreground max-w-[100px] truncate", children: j.buildingName.replace(
              /^(DLF|Prestige|Godrej|Embassy|Oberoi) /,
              ""
            ).slice(0, 14) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-2 text-right font-mono text-foreground", children: j.financials.baseAmount.toLocaleString("en-IN") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-1.5 pr-2 text-right font-mono text-amber-400", children: [
              (j.financials.commissionRate * 100).toFixed(0),
              "%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-right font-mono text-emerald-400", children: j.financials.technicianPayout.toLocaleString(
              "en-IN"
            ) })
          ] }, j.id)) })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end px-5 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        size: "sm",
        onClick: onClose,
        className: "text-muted-foreground text-xs font-mono",
        "data-ocid": `technician.detail.${tech.id}.close_button`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3 mr-1" }),
          "Collapse"
        ]
      }
    ) })
  ] }) }) });
}
function FilterSidebar({
  filters,
  onChange,
  onReset
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-2", children: "Cert Status" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: ["All", "Valid", "Expiring Soon", "Expired"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: cn(
            "w-full text-left px-2.5 py-1.5 rounded text-xs font-mono transition-colors",
            filters.certStatus === s ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
          ),
          "data-ocid": `technician.filter.cert_status.${s.toLowerCase().replace(/\s/g, "_")}`,
          onClick: () => onChange({ certStatus: s }),
          children: s
        },
        s
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-2", children: "Skills" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: ALL_SKILLS.map((skill) => {
        const active = filters.skills.includes(skill);
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: cn(
              "px-2 py-0.5 rounded-full text-[10px] font-mono border transition-colors",
              active ? "bg-primary/15 text-primary border-primary/40" : "bg-transparent text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            ),
            "data-ocid": `technician.filter.skill.${skill.toLowerCase()}`,
            onClick: () => onChange({
              skills: active ? filters.skills.filter((s) => s !== skill) : [...filters.skills, skill]
            }),
            children: skill
          },
          skill
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-2", children: "Availability" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: [
        "All",
        TechnicianAvailability.AVAILABLE,
        TechnicianAvailability.ON_JOB,
        TechnicianAvailability.OFFLINE
      ].map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: cn(
            "w-full text-left px-2.5 py-1.5 rounded text-xs font-mono transition-colors",
            filters.availability === a ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
          ),
          "data-ocid": `technician.filter.avail.${a.toLowerCase()}`,
          onClick: () => onChange({ availability: a }),
          children: a === "All" ? "All" : a.replace("_", " ")
        },
        a
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "ghost",
        size: "sm",
        className: "w-full text-muted-foreground text-xs font-mono",
        "data-ocid": "technician.filter.reset_button",
        onClick: onReset,
        children: "Reset Filters"
      }
    )
  ] });
}
function SortIcon({
  col,
  active,
  dir
}) {
  if (col !== active)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3 w-3 text-muted-foreground/40" });
  return dir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3 w-3 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3 w-3 text-primary" });
}
function exportCSV(techs) {
  const header = ["Name", "Phone", "Cert Level", "Cert Expiry", "Status"];
  const rows = techs.map((t) => [
    t.name,
    t.phone,
    `IS 17900 ${t.certLevel}`,
    new Date(t.certExpiry).toLocaleDateString("en-IN"),
    t.certStatus
  ]);
  const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "aiec-cert-renewals.csv";
  a.click();
  URL.revokeObjectURL(url);
}
function TableSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((key) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "pl-5 pr-3 py-3 w-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4 rounded" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-8 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-28" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-16" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 rounded-full" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-14" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-20 ml-auto" }) })
  ] }, key)) });
}
function TechnicianDirectory() {
  const [search, setSearch] = reactExports.useState("");
  const [debouncedSearch, setDebouncedSearch] = reactExports.useState("");
  const [filters, setFilters] = reactExports.useState({
    certStatus: "All",
    skills: [],
    availability: "All"
  });
  const [sortKey, setSortKey] = reactExports.useState("name");
  const [sortDir, setSortDir] = reactExports.useState("asc");
  const [expandedId, setExpandedId] = reactExports.useState(null);
  const [selected, setSelected] = reactExports.useState(/* @__PURE__ */ new Set());
  const [mobileFilterOpen, setMobileFilterOpen] = reactExports.useState(false);
  const debounceRef = reactExports.useRef(null);
  const { data: liveTechnicians, isLoading } = useTechnicians();
  const enriched = reactExports.useMemo(() => {
    if (liveTechnicians && liveTechnicians.length > 0) {
      const adapted = liveTechnicians.map(
        adaptBackendTechnician
      );
      return enrichTechnicians(adapted);
    }
    return enrichedMock;
  }, [liveTechnicians]);
  reactExports.useMemo(
    () => Array.from(new Set(enriched.flatMap((t) => t.skills))).sort(),
    [enriched]
  );
  reactExports.useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setDebouncedSearch(search), 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [search]);
  const filtered = reactExports.useMemo(() => {
    let list = enriched;
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter(
        (t) => t.name.toLowerCase().includes(q) || t.phone.includes(q) || t.city.toLowerCase().includes(q) || t.skills.some((s) => s.toLowerCase().includes(q))
      );
    }
    if (filters.certStatus !== "All") {
      list = list.filter((t) => t.certStatus === filters.certStatus);
    }
    if (filters.skills.length > 0) {
      list = list.filter(
        (t) => filters.skills.every((s) => t.skills.includes(s))
      );
    }
    if (filters.availability !== "All") {
      list = list.filter((t) => t.availability === filters.availability);
    }
    list = [...list].sort((a, b) => {
      let av = "";
      let bv = "";
      if (sortKey === "name") {
        av = a.name;
        bv = b.name;
      } else if (sortKey === "city") {
        av = a.city;
        bv = b.city;
      } else if (sortKey === "certExpiry") {
        av = a.certExpiry;
        bv = b.certExpiry;
      } else if (sortKey === "earningsYTD") {
        av = a.earningsYTD;
        bv = b.earningsYTD;
      } else if (sortKey === "lastJobDate") {
        av = a.lastJobDate ?? "";
        bv = b.lastJobDate ?? "";
      } else if (sortKey === "availability") {
        av = a.availability;
        bv = b.availability;
      }
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [debouncedSearch, filters, sortKey, sortDir, enriched]);
  const stats = reactExports.useMemo(() => {
    const total = enriched.length;
    const valid = enriched.filter((t) => t.certStatus === "Valid").length;
    const expiring = enriched.filter(
      (t) => t.certStatus === "Expiring Soon"
    ).length;
    const ytd = enriched.reduce((s, t) => s + t.earningsYTD, 0);
    return { total, valid, expiring, ytd };
  }, [enriched]);
  function handleSort(key) {
    if (sortKey === key) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }
  function toggleSelect(id) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }
  function toggleAll() {
    if (selected.size === filtered.length) setSelected(/* @__PURE__ */ new Set());
    else setSelected(new Set(filtered.map((t) => t.id)));
  }
  const selectedTechs = enriched.filter((t) => selected.has(t.id));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-5 border-b border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-xl font-display font-bold text-foreground",
              "data-ocid": "technician_directory.page",
              children: "Technician Directory"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] text-muted-foreground font-mono", children: "IS 17900 certified field engineers · Certification tracking · Earnings history" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: cn(
              "font-mono text-[11px]",
              liveTechnicians && liveTechnicians.length > 0 ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25" : "bg-muted text-muted-foreground border-border"
            ),
            children: [
              enriched.length,
              " Technicians"
            ]
          }
        ),
        liveTechnicians && liveTechnicians.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: "text-[9px] font-mono border-emerald-500/30 text-emerald-400 bg-emerald-500/5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse mr-1" }),
              "Live"
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 bg-muted/20 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Technicians",
          value: stats.total,
          icon: Users,
          color: "bg-primary/15 text-primary"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Certs Valid",
          value: stats.valid,
          sub: "IS 17900:2025",
          icon: Award,
          color: "bg-emerald-500/15 text-emerald-400"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Expiring ≤30 Days",
          value: stats.expiring,
          sub: "Renewal required",
          icon: Shield,
          color: "bg-amber-500/15 text-amber-400"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Earnings Paid YTD",
          value: `₹${(stats.ytd / 1e5).toFixed(1)}L`,
          sub: "Technician payouts",
          icon: IndianRupee,
          color: "bg-sky-500/15 text-sky-400"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-3 border-b border-border bg-card flex items-center gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-52", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            className: "pl-8 h-8 text-sm font-mono bg-muted/30",
            placeholder: "Search name, phone, skills…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            "data-ocid": "technician.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "lg:hidden h-8 gap-2 font-mono text-xs",
          "data-ocid": "technician.filter.mobile_toggle",
          onClick: () => setMobileFilterOpen((v) => !v),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "h-3.5 w-3.5" }),
            "Filters",
            (filters.certStatus !== "All" || filters.skills.length > 0 || filters.availability !== "All") && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground font-mono ml-auto", children: [
        filtered.length,
        " of ",
        enriched.length,
        " shown"
      ] })
    ] }),
    mobileFilterOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden px-6 py-4 bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterSidebar,
      {
        filters,
        onChange: (f) => setFilters((prev) => ({ ...prev, ...f })),
        onReset: () => setFilters({ certStatus: "All", skills: [], availability: "All" })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 min-h-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "hidden lg:block w-52 shrink-0 border-r border-border bg-card p-4 overflow-y-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-3.5 w-3.5 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground font-mono uppercase tracking-widest", children: "Filters" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterSidebar,
          {
            filters,
            onChange: (f) => setFilters((prev) => ({ ...prev, ...f })),
            onReset: () => setFilters({ certStatus: "All", skills: [], availability: "All" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0 overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40 sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "pl-5 pr-3 py-3 w-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Checkbox,
            {
              checked: selected.size === filtered.length && filtered.length > 0,
              onCheckedChange: toggleAll,
              "data-ocid": "technician.select_all.checkbox",
              "aria-label": "Select all"
            }
          ) }),
          [
            { key: "name", label: "Technician" },
            { key: "city", label: "City" },
            { key: null, label: "Skills" },
            { key: "certExpiry", label: "IS 17900 Cert" },
            { key: "earningsYTD", label: "Earnings YTD" },
            { key: "lastJobDate", label: "Last Job" }
          ].map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "th",
            {
              className: cn(
                "px-3 py-3 text-left text-[10px] font-mono uppercase tracking-widest text-muted-foreground",
                key && "cursor-pointer select-none hover:text-foreground"
              ),
              onClick: () => key && handleSort(key),
              onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && key && handleSort(key),
              "data-ocid": key ? `technician.sort.${key}` : `technician.col.${label.toLowerCase()}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                label,
                key && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SortIcon,
                  {
                    col: key,
                    active: sortKey,
                    dir: sortDir
                  }
                )
              ] })
            },
            label
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-right text-[10px] font-mono uppercase tracking-widest text-muted-foreground pr-5", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableSkeleton, {}) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 8,
            className: "py-16 text-center",
            "data-ocid": "technician.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-10 w-10 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-mono text-sm", children: "No technicians match your filters" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "font-mono text-xs",
                  onClick: () => {
                    setSearch("");
                    setFilters({
                      certStatus: "All",
                      skills: [],
                      availability: "All"
                    });
                  },
                  "data-ocid": "technician.empty_state.reset_button",
                  children: "Clear Filters"
                }
              )
            ] })
          }
        ) }) : filtered.flatMap((tech, idx) => {
          const isExpanded = expandedId === tech.id;
          const isSelected = selected.has(tech.id);
          const initials = tech.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
          const rows = [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: cn(
                  "transition-colors group",
                  isSelected && "bg-primary/5",
                  isExpanded && "bg-muted/20",
                  !isSelected && !isExpanded && "hover:bg-muted/20"
                ),
                "data-ocid": `technician.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "pl-5 pr-3 py-3 w-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Checkbox,
                    {
                      checked: isSelected,
                      onCheckedChange: () => toggleSelect(tech.id),
                      "data-ocid": `technician.checkbox.${idx + 1}`,
                      "aria-label": `Select ${tech.name}`
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-bold font-mono text-primary", children: initials }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: tech.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono text-muted-foreground truncate", children: tech.phone })
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground font-mono", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 shrink-0" }),
                    tech.city
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 max-w-[180px]", children: [
                    tech.skills.slice(0, 3).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: "text-[9px] font-mono px-1 py-0 bg-muted/50 text-muted-foreground border-border",
                        children: s
                      },
                      s
                    )),
                    tech.skills.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Badge,
                      {
                        variant: "outline",
                        className: "text-[9px] font-mono px-1 py-0 bg-muted/50 text-muted-foreground border-border",
                        children: [
                          "+",
                          tech.skills.length - 3
                        ]
                      }
                    )
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CertBadge, { status: tech.certStatus }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono text-muted-foreground", children: new Date(tech.certExpiry).toLocaleDateString(
                      "en-IN"
                    ) })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono text-emerald-400 font-semibold", children: [
                      "₹",
                      tech.earningsYTD.toLocaleString("en-IN")
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-mono", children: "YTD 2026" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-xs font-mono text-muted-foreground", children: tech.lastJobDate ? new Date(tech.lastJobDate).toLocaleDateString(
                    "en-IN"
                  ) : "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 pr-5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "outline",
                      size: "sm",
                      className: "h-7 text-[11px] font-mono gap-1",
                      "data-ocid": `technician.expand.${idx + 1}`,
                      onClick: () => setExpandedId(isExpanded ? null : tech.id),
                      children: [
                        "View Details",
                        isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3 w-3" })
                      ]
                    }
                  ) })
                ]
              },
              tech.id
            )
          ];
          if (isExpanded) {
            rows.push(
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DetailPanel,
                {
                  tech,
                  onClose: () => setExpandedId(null)
                },
                `${tech.id}-detail`
              )
            );
          }
          return rows;
        }) })
      ] }) })
    ] }),
    selected.size >= 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 bg-card border border-primary/40 rounded-xl shadow-xl animate-slide-up",
        "data-ocid": "technician.bulk_action.bar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-mono text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-primary", children: selected.size }),
            " ",
            "technicians selected"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "h-8 gap-2 font-mono text-xs",
              "data-ocid": "technician.bulk_action.export_button",
              onClick: () => exportCSV(selectedTechs),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                "Export Renewal CSV"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-8 w-8 text-muted-foreground",
              "data-ocid": "technician.bulk_action.cancel_button",
              onClick: () => setSelected(/* @__PURE__ */ new Set()),
              "aria-label": "Dismiss selection",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-2 border-t border-border bg-muted/10 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: cn(
            "h-1.5 w-1.5 rounded-full",
            liveTechnicians && liveTechnicians.length > 0 ? "bg-emerald-400 animate-pulse" : "bg-muted-foreground/40"
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-muted-foreground/60", children: liveTechnicians && liveTechnicians.length > 0 ? `Live backend data · ${liveTechnicians.length} technicians loaded` : "Demo data · Connect backend to see live technicians" }),
      void 0
    ] })
  ] });
}
export {
  TechnicianDirectory as default
};
