import fs from 'fs';

let content = fs.readFileSync('src/frontend/src/pages/TechnicianDirectory.tsx', 'utf-8');

const replacement = `const YEAR_START = new Date("2026-01-01T00:00:00Z");

// ⚡ Bolt Performance Optimization:
// Grouping jobs by technicianId up-front in O(m) time into a Map.
// This prevents O(n * m) nested iterations when getting technician stats (earnings, last job, recent jobs),
// effectively turning O(n²) bottlenecks into O(n + m) linear operations.
const jobsByTechnician = jobs.reduce((acc, job) => {
  if (job.technicianId) {
    const list = acc.get(job.technicianId) || [];
    list.push(job);
    acc.set(job.technicianId, list);
  }
  return acc;
}, new Map<string, Job[]>());

function getCertStatus(expiry: string): CertStatus {`;

content = content.replace(/const YEAR_START = new Date\("2026-01-01T00:00:00Z"\);\n\nconst jobsByTechnician[\s\S]*?\}, new Map<string, Job\[\]>\(\)\);\n\nfunction getCertStatus\(expiry: string\): CertStatus \{/, replacement);


// Fix in-place sorting mutation
content = content.replace(
  'function getLastTenJobs(techId: string): Job[] {\n  return (jobsByTechnician.get(techId) || [])\n    .sort(',
  'function getLastTenJobs(techId: string): Job[] {\n  return [...(jobsByTechnician.get(techId) || [])]\n    .sort('
);

fs.writeFileSync('src/frontend/src/pages/TechnicianDirectory.tsx', content);
