# Security Specification — Dr. José Roberto Maranhas Júnior

## 1. Data Invariants
1. **Appointments (`/appointments/{appointmentId}`)**: Patient bookings contain PII (`patientName`, `patientPhone`, `patientEmail`). Anyone may submit a booking request only when `status == 'pending'`, `createdAt == request.time`, and every field matches the strict blueprint schema and length limits. Only a verified administrator (`drmaranhas@gmail.com` with `email_verified == true` or document in `/admins/{uid}`) can read, list, update status, or delete bookings; a signed-in patient may read only their own document when `patientUid == request.auth.uid`.
2. **Testimonials (`/testimonials/{testimonialId}`)**: Only approved reviews (`approved == true`) are publicly readable or listable. Public submissions must always start with `approved == false`, `rating` integer in `[1, 5]`, and `createdAt == request.time`. Only verified administrators may list unapproved testimonials, toggle `approved`, or delete entries.
3. **Site Metadata (`/site_meta/{metaId}`)**: Publicly readable for the content-update notification arrow; writable strictly by verified administrators with `updatedAt == request.time`.
4. **Admins (`/admins/{adminUid}`)**: Readable only by the owner UID or another verified administrator; no client-side self-promotion allowed (`allow create, update, delete: if false`).
5. **Global Safety Net**: Default-deny rule `match /{document=**} { allow read, write: if false; }` blocks every undeclared path.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. **Pre-approved testimonial spoofing**: `POST /testimonials/t1` with `{ approved: true, authorName: "A", ... }`.
2. **Pre-confirmed appointment spoofing**: `POST /appointments/a1` with `{ status: "confirmed", ... }`.
3. **Shadow field injection on appointment create**: adding `isAdminVerified: true` to `/appointments/a1`.
4. **Unverified email admin spoofing**: Google token with `email: "drmaranhas@gmail.com"`, `email_verified: false` reading `/appointments`.
5. **Cross-patient PII read**: random signed-in user reading `/appointments/otherPatientDoc`.
6. **Oversized ID poisoning**: creating `/appointments/${"a".repeat(200)}`.
7. **Forged client timestamp**: `POST /appointments/a1` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
8. **Out-of-range rating poisoning**: `POST /testimonials/t1` with `rating: 99`.
9. **Value poisoning on testimonial approval**: admin-less update setting `comment: 12345` or 10KB string.
10. **Immutable field mutation**: changing `createdAt` or `confirmationCode` on appointment update.
11. **Self-promotion to admin**: signed-in user writing `/admins/${uid}` with `{ role: "admin" }`.
12. **Blanket list scraping**: anonymous user calling `list` on `/appointments` or listing unapproved `/testimonials`.
