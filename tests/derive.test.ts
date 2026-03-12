import { derivePersona, deriveAll } from '../src/builder/derive';
import { PersonaInput } from '../src/types/persona';

const input: PersonaInput = {
  id: 'test-001',
  name: 'Test User',
  title: 'Director of Sales',
  seniority: 'director',
  department: 'Sales',
  companySize: 200,
  industry: 'SaaS',
  annualBudgetUsd: 80_000,
  jtbd: {
    trigger:    'Pipeline is unpredictable and quota attainment is slipping.',
    goal:       'reliably hit quarterly quota',
    anxieties:  ['implementation risk'],
    motivators: ['executive visibility'],
  },
  painPoints: ['No visibility into deal health'],
  preferredChannels: ['email'],
  interviewCount: 5,
};

describe('derivePersona', () => {
  it('sets archetype from seniority and department', () => {
    const p = derivePersona(input);
    expect(p.archetype).toContain('Director');
    expect(p.archetype).toContain('Sales');
  });

  it('includes first pain point in messaging angle', () => {
    const p = derivePersona(input);
    expect(p.messagingAngle).toContain('No visibility into deal health');
  });

  it('outreach template contains first name placeholder', () => {
    const p = derivePersona(input);
    expect(p.outreachTemplate).toContain('{{first_name}}');
  });

  it('preserves all input fields on the returned persona', () => {
    const p = derivePersona(input);
    expect(p.id).toBe(input.id);
    expect(p.interviewCount).toBe(input.interviewCount);
  });
});

describe('deriveAll', () => {
  it('returns the same count of personas as inputs', () => {
    const result = deriveAll([input, { ...input, id: 'test-002' }]);
    expect(result).toHaveLength(2);
  });
});
