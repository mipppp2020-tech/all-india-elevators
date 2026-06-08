import fs from 'fs';

let content = fs.readFileSync('src/frontend/src/pages/TechnicianDirectory.tsx', 'utf-8');

content = content.replace(
  'function getEarningsYTD(techId: string): number {\n  return (jobsByTechnician.get(techId) || [])\n    .filter(\n      (j) =>\n        j.technicianId === techId &&\n        j.completedAt &&\n        new Date(j.completedAt) >= YEAR_START,\n    )',
  'function getEarningsYTD(techId: string): number {\n  return (jobsByTechnician.get(techId) || [])\n    .filter(\n      (j) =>\n        j.completedAt &&\n        new Date(j.completedAt) >= YEAR_START,\n    )'
);

content = content.replace(
  'function getLastJobDate(techId: string): string | null {\n  const techJobsSorted = (jobsByTechnician.get(techId) || [])\n    .filter((j) => j.technicianId === techId && j.completedAt)',
  'function getLastJobDate(techId: string): string | null {\n  const techJobsSorted = (jobsByTechnician.get(techId) || [])\n    .filter((j) => j.completedAt)'
);

content = content.replace(
  'function getLastTenJobs(techId: string): Job[] {\n  return (jobsByTechnician.get(techId) || [])\n    .filter((j) => j.technicianId === techId)',
  'function getLastTenJobs(techId: string): Job[] {\n  return (jobsByTechnician.get(techId) || [])'
);

fs.writeFileSync('src/frontend/src/pages/TechnicianDirectory.tsx', content);
