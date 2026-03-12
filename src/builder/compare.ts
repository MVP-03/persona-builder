import { Persona } from '../types/persona';

export interface PersonaDiff {
  field: string;
  a: string | number;
  b: string | number;
}

export function comparePersonas(a: Persona, b: Persona): PersonaDiff[] {
  const FIELDS: Array<keyof Persona> = [
    'seniority',
    'department',
    'companySize',
    'industry',
    'annualBudgetUsd',
    'archetype',
    'messagingAngle',
  ];

  return FIELDS.filter(f => a[f] !== b[f]).map(f => ({
    field: f,
    a:     a[f] as string | number,
    b:     b[f] as string | number,
  }));
}

export function rankByInterviews(personas: Persona[]): Persona[] {
  return [...personas].sort((a, b) => b.interviewCount - a.interviewCount);
}
