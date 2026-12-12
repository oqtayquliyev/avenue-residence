# Avenue Residence — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Default Deny**: Any unmatched path under `/databases/{database}/documents` is unconditionally denied for both reads and writes.
2. **Verified Admin Gate**: Only the bootstrapped verified owner (`oqtayquliyev4@gmail.com` with `email_verified == true`) or a verified signed-in user present in `/admins/{request.auth.uid}` can perform CMS mutations (`apartments`, `news`, `progress`, `gallery`, `investments`, `siteContent`, `admins`) or access private inquiries.
3. **PII Isolation (`/inquiries`)**: Public visitors may strictly `create` a new inquiry document with `status == 'new'`, `adminNotes == ''`, bounded string lengths, and server-verified `createdAt == request.time` and `updatedAt == request.time`. Neither unauthenticated visitors nor non-admin signed-in users may `get`, `list`, `update`, or `delete` any inquiry.
4. **Immutable Creation Timestamps**: `createdAt` is verified against `request.time` on create and locked (`incoming().createdAt == existing().createdAt`) on every update across all collections.
5. **Path ID Hardening**: Every single-document operation (`get`, `create`, `update`, `delete`) validates document IDs via `isValidId()` (`<= 128` chars, `^[a-zA-Z0-9_\-]+$`).
6. **Strict Key Allowlists & Array Bounds**: Every entity enforces `hasAll` + `hasOnly` on create and `affectedKeys().hasOnly(...)` on update, plus `.size()` caps on every string and array.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **DD-01 (Email Spoofing)**: Unverified token (`email: 'oqtayquliyev4@gmail.com'`, `email_verified: false`) attempting to write `/apartments/ar_01`. Must be `PERMISSION_DENIED`.
2. **DD-02 (PII Blanket Read)**: Non-admin signed-in user attempting `get` on `/inquiries/inq_01`. Must be `PERMISSION_DENIED`.
3. **DD-03 (PII List Scraping)**: Unauthenticated or non-admin signed-in user attempting `list` on `/inquiries`. Must be `PERMISSION_DENIED`.
4. **DD-04 (Shadow Ghost Field on Inquiry Create)**: Public visitor creating `/inquiries/inq_02` with extra ghost field `isVerified: true`. Must be `PERMISSION_DENIED`.
5. **DD-05 (Status Shortcutting on Inquiry Create)**: Public visitor creating `/inquiries/inq_03` with `status: 'closed'` instead of `'new'`. Must be `PERMISSION_DENIED`.
6. **DD-06 (Admin Notes Injection on Create)**: Public visitor creating `/inquiries/inq_04` with non-empty `adminNotes: 'approved'`. Must be `PERMISSION_DENIED`.
7. **DD-07 (Client Timestamp Forgery)**: Public visitor creating `/inquiries/inq_05` with forged past `createdAt` instead of `request.time`. Must be `PERMISSION_DENIED`.
8. **DD-08 (ID Poisoning)**: Attacker creating `/inquiries/invalid$id/../hack` or a 200-char ID. Must be `PERMISSION_DENIED`.
9. **DD-09 (Denial-of-Wallet Oversized String)**: Visitor creating `/inquiries/inq_06` with a 5,000-character `message` (limit is 2,000). Must be `PERMISSION_DENIED`.
10. **DD-10 (Self-Assigned Admin Escalation)**: Non-admin signed-in user creating `/admins/{ownUid}` with `role: 'superadmin'`. Must be `PERMISSION_DENIED`.
11. **DD-11 (Immutable `createdAt` Tampering)**: Admin updating `/apartments/ar_01` while modifying `createdAt`. Must be `PERMISSION_DENIED`.
12. **DD-12 (Value Poisoning on Update)**: Admin updating `/apartments/ar_01` with `priceAzn: "free"` (string instead of number) or `highlightsAz` array exceeding 8 items on `/investments/inv_01`. Must be `PERMISSION_DENIED`.
