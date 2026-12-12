# HealthSync Triage UI

This React/Vite app is the browser interface for the experimental HealthSync
triage prototype. It collects vitals and red-flag inputs, shows a calculated
priority, and allows a clinician override.

> This is a prototype for software development and research only. It is not
> clinically validated and must not be used for patient-care decisions.

## Develop

Requires Node.js and npm.

```bash
npm ci
npm run dev
```

## Available scripts

```bash
npm run lint
npm run build
npm run preview
```

The current UI uses the local scoring module in `src/lib/scoring.js`. It is
not yet connected to the FastAPI backend; see the
[repository README](../../README.md) for the full project status.
