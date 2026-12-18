# LifeSure

LifeSure is a premium fintech-style life-insurance advisory demo built for a college hackathon. The experience is designed around one clear customer journey: understand your household context, compare two protection methods, explore fictional plans, and book a conversation with a fictional advisor.

## Run locally

```bash
pnpm install
pnpm dev
```

The app runs on port 3000. A production build is available with `pnpm build`.

## Demo flow

1. Open the landing page and choose **Log in**.
2. Use the prefilled demo access or any valid email plus a 4+ character password.
3. Visit the four stages in the left navigation.
4. Update the profile to see the HLV, Needs Approach, recommended range, dashboard coverage gap, and premium estimate respond.
5. Select a fictional product, browse fictional advisors, and book a demo appointment.
6. Open the floating LifeSure assistant for contextual explanations.
7. Switch between English, తెలుగు, and हिन्दी from the header language selector.

## Honest demo boundary

This version is a working frontend-first hackathon demo. Profile, calculation, booking, language, and assistant state persist in browser localStorage for continuity. Product and advisor records are fictional. Premium figures are labelled as fictional estimates and are not insurer quotations.

The code intentionally keeps calculation and matching functions deterministic and easy to replace with Java REST/JDBC endpoints and MySQL repositories. A production implementation should add server-side authentication, hashed credentials, role authorization, server-side validation, transactional appointment locking, database migrations, PDF generation, and a real AI provider through server-only secrets. The assistant currently provides contextual demo guidance and explicitly says when a live AI connection is not configured.

## Suggested production API seams

- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/me`
- `GET|PUT /api/profile`, `POST /api/calculations/hlv`, `POST /api/calculations/needs`
- `GET /api/products`, `GET /api/products/recommendations`
- `GET /api/advisors`, `GET /api/advisors/:id/availability`, `POST /api/appointments`
- `POST /api/assistant/messages`
- `GET /api/reports/protection.pdf`

## Notes for presentation

- Lead with the landing page and the “Protect today. Secure tomorrow.” positioning.
- Demonstrate changing annual income or dependents in the profile, then show how the recommended range changes.
- Call out the transparent formulas and fictional-data labelling.
- Book an advisor to show a complete end-to-end outcome.
