# PVAS live pilot acceptance test
Status (2026-12-28): database regression passed using rolled-back synthetic records; three fictional Auth identities and two test-only adult profiles provisioned, one coach assignment verified; actual password login, browser UI and Storage transfer pending. Live unauthenticated REST reads were rejected. No production release.

## Temporary Auth accounts
In the approved Supabase pilot project's Authentication > Users, use the supported admin create-user interface (not direct SQL writes to auth.users). Create three distinct synthetic identities: player 001, player 002 and coach 001. For a controlled fictional test, use the Create user flow with separate strong temporary passwords, not invitations to actual third parties. Never commit passwords, tokens, or service credentials. The administrator confirms synthetic identities only; this is not consent for real participants.

After account creation, the operator verifies the three exact auth IDs and inserts profiles for the two fictional adults with consent_version set to test-only and assigns the coach to Player 001 only. Do not assign a coach to Player 002. Do not enroll real participants.

## Browser test sequence and expected outcomes
1. Sign into the Vercel preview as Player 001. Only Player 001 appears. Log BU100 practice (30 minutes), then completion (15 minutes); verify 45 total minutes.
2. Upload synthetic MP4, MOV or WebM (max 6 MB), showing no person or private information; title Baseline fixture. Confirm it appears and plays after an authenticated download.
3. Sign out. Sign in as coach: Player 001 only. Review baseline and enter three timestamped observations (L1, L2, L3), create plan, record baseline 10/20 free throws and reassessment 16/20.
4. Sign out. Sign in as Player 002: cannot see Player 001's videos, activity, observations, assessments, or coach plan. Test direct access by exact known synthetic record ID only; expect denial/empty rows.
5. Sign back in as Player 001: dashboard displays the two comparable measurements and +6 makes (30 percentage-point change when normalized to the same denominator), 45 minutes, and three observations.
6. Sign out and verify portal hides all records and clears all six private forms, selection and video object URL; try reading the synthetic object while signed out (expect denial). Switch between authorized players in a suitable fixture and verify a failed refresh never exposes the previous player's data. A refresh intentionally discards unsaved form drafts.
7. Verify iPhone and desktop layout, upload error handling, expiration/sign-out, and repeatable refresh behavior.
8. Revoke test accounts' sessions, remove test objects through the Storage API/dashboard, then delete only verified test profiles and identities using the administrator's normal workflow. Verify no test records remain. Do not delete other accounts.

## Automated portal privacy regression
Run `node --test tests/pvas_portal_privacy.test.cjs` from the repository root. Four dependency-free tests cover sign-out cleanup, failed refresh isolation, successful player refresh and stale-response rejection after sign-out. These are simulated DOM/network-state tests, not proof of browser login or video transfer.

## Release gate
Both the database regression and actual browser/Storage checks must pass. Keep preview/development configuration only; no production registration, minors, real player footage, or proprietary scoring until consent, retention, and access control workflows are reviewed. No payment services or paid subscriptions.
