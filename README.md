# SchemeMatch

SchemeMatch is a hackathon prototype for a personalized education-support navigator for Indian students and families.

Central product concept:

> Your path to education support.

This repository currently contains only the project foundation. It does not include the polished UI, OpenAI integration, authentication, uploads, or real government integrations.

## Safety boundaries

- This is not an official government product.
- The app must never imply government approval, partnership, submission, or status access.
- V1 uses only synthetic student profiles and clearly labeled demo schemes.
- Do not request or store Aadhaar, PAN, OTP, bank account, payment, or government credential data.
- Do not contact or interfere with live government systems.
- All future submission and status flows must remain mocked unless a separately approved architecture changes that.
- Final eligibility is deterministic and explainable. It is not decided by an LLM.

## Architecture

The approved foundation is a single Next.js application:

```text
Browser
  -> Next.js app
  -> deterministic eligibility engine
  -> synthetic student data + curated demo scheme data
```

The rules engine is the source of truth. Future AI features may explain results or help draft mock application content, but must not decide eligibility or override rule results.

## Current stack

- Next.js
- TypeScript
- Tailwind CSS
- Vitest
- Local JSON demo data
- Pure TypeScript eligibility engine

## Core product objects

- `StudentProfile`
- `Scheme`
- `EligibilityRule`
- `MatchResult`
- `Requirement`
- `Application`
- `ApplicationStatus`

Types live in `types/`. The eligibility engine lives in `lib/eligibility/`.

## Match statuses

SchemeMatch does not display fake numerical eligibility percentages. The engine returns named statuses:

- `strong_match`
- `needs_verification`
- `not_currently_a_match`
- `insufficient_information`

Application readiness is tracked separately:

- `ready_to_prepare`
- `missing_required_items`
- `needs_verification`
- `not_ready`

## Demo data

Demo opportunities live in `data/schemes.json`.

Synthetic profiles live in `data/mock-students.json`.

Every scheme is marked with:

- `demo: true`
- `applicationMode: "mock_only"`
- a prototype disclaimer
- deadline information
- deterministic eligibility rules
- mock-only requirements

## Development commands

```bash
npm install
npm run test
npm run typecheck
npm run dev
```

## Deliberately not built yet

- Polished UI
- OpenAI integration
- Authentication
- Real document uploads
- Real government integrations
- Real submissions
- Generic scholarship directory
- Generic chatbot experience
- Total rupee value calculations unless curated scheme data explicitly supports reliable values
