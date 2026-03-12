import { PersonaInput, Persona } from '../types/persona';

function buildArchetype(input: PersonaInput): string {
  const seniorityLabel: Record<string, string> = {
    IC:       'Individual Contributor',
    manager:  'Manager',
    director: 'Director',
    vp:       'VP',
    'c-suite': 'Executive',
  };
  return `${seniorityLabel[input.seniority] ?? input.seniority} — ${input.department}`;
}

function buildMessagingAngle(input: PersonaInput): string {
  const topPain = input.painPoints[0] ?? 'their biggest challenge';
  const topGoal = input.jtbd.goal;
  return `Lead with how we solve "${topPain}" and connect it to their goal: "${topGoal}".`;
}

function buildOutreachTemplate(input: PersonaInput): string {
  const trigger  = input.jtbd.trigger;
  const channel  = input.preferredChannels[0] ?? 'email';
  return `Hi {{first_name}}, ${trigger.toLowerCase().replace(/\.$/, '')} — `
       + `we help ${input.department.toLowerCase()} teams like yours ${input.jtbd.goal.toLowerCase()}. `
       + `Worth a quick ${channel === 'email' ? 'note' : 'message'}?`;
}

export function derivePersona(input: PersonaInput): Persona {
  return {
    ...input,
    archetype:        buildArchetype(input),
    messagingAngle:   buildMessagingAngle(input),
    outreachTemplate: buildOutreachTemplate(input),
  };
}

export function deriveAll(inputs: PersonaInput[]): Persona[] {
  return inputs.map(derivePersona);
}
