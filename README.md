# Intelligent Triage Overlay

An experimental HealthSync interface for entering vital signs and reviewing
triage-priority calculations. The repository contains a React/Vite frontend
and an early FastAPI backend scaffold.

> **Important:** This is a software prototype, not a medical device or source
> of clinical advice. It has not been clinically validated and must not be used
> to make patient-care decisions.

## Current architecture

```mermaid
flowchart LR
    Clinician["Clinician enters vitals and flags"]
    UI["React triage interface"]
    Local["Frontend scoring module"]
    API["FastAPI scoring endpoint (scaffold)"]
    Clinician --> UI --> Local
    UI -. "Not currently wired to the API" .-> API
```

The current interface calculates a result in the browser through
`frontend/healthsync-ui/src/lib/scoring.js`. The backend exposes a separate
`POST /triage/calculate` route, but the frontend does not call it yet.

## Frontend

Requirements: Node.js and npm.

```bash
cd frontend/healthsync-ui
npm ci
npm run dev
```

Other available scripts:

```bash
npm run lint
npm run build
npm run preview
```

## Backend status

The backend is an incomplete scaffold. Before running it, reconcile the
router's `schemas` import with the repository's `schema/` directory and add
SQLAlchemy to `backend/requirements.txt` (it is imported by
`backend/database.py`). The frontend currently works independently of this
service.

## Repository layout

```text
backend/                         FastAPI route, models, and scoring prototype
frontend/healthsync-ui/          React/Vite triage interface
frontend/react_structure/        Frontend structure notes
```

Any future clinical use would require qualified clinical review, validation,
privacy and security review, and appropriate regulatory assessment.
