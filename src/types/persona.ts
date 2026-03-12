export type SeniorityLevel = 'IC' | 'manager' | 'director' | 'vp' | 'c-suite';

export interface JobToBeDone {
  trigger: string;      // what pushes them to seek a solution
  goal: string;         // functional outcome they want
  anxieties: string[];  // top concerns before buying
  motivators: string[]; // things that pull them toward action
}

export interface PersonaInput {
  id: string;
  name: string;
  title: string;
  seniority: SeniorityLevel;
  department: string;
  companySize: number;          // headcount
  industry: string;
  annualBudgetUsd: number;
  jtbd: JobToBeDone;
  painPoints: string[];
  preferredChannels: string[];
  interviewCount: number;       // number of interviews this persona is based on
}

export interface Persona extends PersonaInput {
  archetype: string;            // derived short label, e.g. "Overwhelmed Ops Lead"
  messagingAngle: string;       // recommended first-touch angle
  outreachTemplate: string;     // one-liner cold open
}
