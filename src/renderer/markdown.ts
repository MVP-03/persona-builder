import { Persona } from '../types/persona';

function usd(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
}

export function renderPersonaMarkdown(p: Persona): string {
  return [
    `# ${p.name} — ${p.archetype}`,
    '',
    `**Title:** ${p.title}  `,
    `**Department:** ${p.department}  `,
    `**Seniority:** ${p.seniority}  `,
    `**Company size:** ~${p.companySize.toLocaleString()} employees  `,
    `**Industry:** ${p.industry}  `,
    `**Annual budget:** ${usd(p.annualBudgetUsd)}  `,
    `**Based on:** ${p.interviewCount} interviews`,
    '',
    '## Job to Be Done',
    '',
    `**Trigger:** ${p.jtbd.trigger}  `,
    `**Goal:** ${p.jtbd.goal}`,
    '',
    '**Anxieties:**',
    ...p.jtbd.anxieties.map(a => `- ${a}`),
    '',
    '**Motivators:**',
    ...p.jtbd.motivators.map(m => `- ${m}`),
    '',
    '## Pain Points',
    '',
    ...p.painPoints.map(pp => `- ${pp}`),
    '',
    '## GTM Guidance',
    '',
    `**Messaging angle:** ${p.messagingAngle}  `,
    `**Preferred channels:** ${p.preferredChannels.join(', ')}`,
    '',
    '**Cold open template:**',
    '',
    `> ${p.outreachTemplate}`,
    '',
  ].join('\n');
}

export function renderAllMarkdown(personas: Persona[]): string {
  return personas.map(renderPersonaMarkdown).join('\n---\n\n');
}
