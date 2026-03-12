import { PersonaInput } from './types/persona';
import { deriveAll } from './builder/derive';
import { comparePersonas, rankByInterviews } from './builder/compare';
import { renderAllMarkdown } from './renderer/markdown';

const inputs: PersonaInput[] = [
  {
    id:   'p-001',
    name: 'Alex Rivera',
    title: 'Head of Revenue Operations',
    seniority: 'director',
    department: 'Revenue Operations',
    companySize: 280,
    industry: 'SaaS',
    annualBudgetUsd: 120_000,
    jtbd: {
      trigger:    'CRM data is inconsistent across teams and pipeline forecasts keep being wrong.',
      goal:       'build a single source of truth for pipeline health',
      anxieties:  ['adoption risk', 'integration complexity', 'vendor lock-in'],
      motivators: ['board-level pressure on forecast accuracy', 'upcoming Series B diligence'],
    },
    painPoints: [
      'Manual data reconciliation wastes 6+ hours per week',
      'No unified view of funnel conversion by segment',
      'Rep activity logging is inconsistent',
    ],
    preferredChannels: ['email', 'linkedin'],
    interviewCount: 9,
  },
  {
    id:   'p-002',
    name: 'Jamie Chen',
    title: 'VP of Marketing',
    seniority: 'vp',
    department: 'Marketing',
    companySize: 500,
    industry: 'Fintech',
    annualBudgetUsd: 400_000,
    jtbd: {
      trigger:    'CAC has risen 40% YoY and the board wants efficiency gains before the next raise.',
      goal:       'lower blended CAC without cutting pipeline volume',
      anxieties:  ['brand risk', 'attribution complexity', 'losing share of voice'],
      motivators: ['CFO scrutiny on marketing ROI', 'competitive pressure from funded rivals'],
    },
    painPoints: [
      'Attribution is broken across paid, organic, and outbound',
      'Content team output not tied to revenue outcomes',
      'ABM lists go stale within 60 days',
    ],
    preferredChannels: ['linkedin', 'email', 'podcast'],
    interviewCount: 7,
  },
];

const personas = deriveAll(inputs);
const ranked   = rankByInterviews(personas);
const diff     = comparePersonas(ranked[0], ranked[1]);

console.log(renderAllMarkdown(ranked));

console.log('\n=== Persona Comparison ===\n');
diff.forEach(d => {
  console.log(`  ${d.field.padEnd(20)}  A: ${String(d.a).slice(0, 40).padEnd(42)}  B: ${String(d.b).slice(0, 40)}`);
});
