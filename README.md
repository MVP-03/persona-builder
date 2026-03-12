# persona-builder

TypeScript CLI for building, comparing, and rendering customer personas from interview data. Uses JTBD four-forces framing.

## Architecture

```
src/
  types/
    persona.ts         PersonaInput, Persona, JobToBeDone interfaces
  builder/
    derive.ts          derivePersona() — archetype, messaging angle, cold open
    compare.ts         comparePersonas(), rankByInterviews()
  renderer/
    markdown.ts        renderPersonaMarkdown(), renderAllMarkdown()
  index.ts             CLI demo — derives, compares, and prints sample personas
tests/
  derive.test.ts       Jest unit tests
```

## Persona fields

| Field | Description |
|---|---|
| `archetype` | Short label derived from seniority + department |
| `messagingAngle` | GTM guidance — connects top pain point to JTBD goal |
| `outreachTemplate` | First-touch cold open with `{{first_name}}` token |
| `jtbd.trigger` | What pushes the persona to seek a solution |
| `jtbd.anxieties` | Pre-purchase concerns (friction forces) |
| `jtbd.motivators` | Pull forces that drive action |

## Quickstart

```bash
npm install
npm run dev    # prints Markdown personas to stdout
npm test       # run Jest tests
npm run build  # compile to dist/
```

## Extending

To score personas against a segment (e.g. filter by budget or company size):

```typescript
import { deriveAll } from './builder/derive';
const personas = deriveAll(inputs).filter(p => p.annualBudgetUsd >= 100_000);
```

To add a new output format, create `src/renderer/csv.ts` and export a `renderCSV(personas)` function — no changes to the builder layer required.
