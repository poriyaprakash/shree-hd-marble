# Local REST interface

The browser uses /api/v1 on the Next.js origin. Only listed methods and paths are forwarded to the fixed loopback Spring port. No arbitrary hosts or forwarding headers are accepted. Direct requests face Spring Security too.

| Method | Path under /api/v1 | Access and result |
| --- | --- | --- |
| GET | /auth/csrf | Returns header and masked token. Sets a session cookie when required. |
| POST | /auth/login | Form username (email) and password. Returns 204 or generic 401. |
| GET | /auth/me | Authenticated email, pending flag, role names and permission strings. No staff grants before MFA. |
| POST | /auth/mfa | Password-verified staff submit code. Success rotates session and returns 204. |
| POST | /admin/invitations | users:manage, email. Stages a new-customer invitation in the local mailbox. |
| POST | /auth/forgot-password | email. Returns 202 for both unknown and eligible addresses. |
| POST | /auth/complete | purpose (invite or reset), token and password. Single-use, returns 204. |
| POST | /auth/logout | Invalidates the session. Returns 204. |
| GET | /admin/security/events | Requires audit:read. Returns up to 25 recent event names and UTC timestamps in descending order. |
| GET | /public/categories | Published material categories by display position. |
| GET | /public/products | Published listing, 1-based page, size 1–48, q, category, colour, pattern, origin, availability, finish, application, thickness, collection, format, featured, fresh and sort. |
| GET | /public/products/{slug} | Published details only. |
| GET | /public/images/{key} | Allowlisted reference JPEG behind the same access policy as the catalogue. |
| GET, POST | /admin/categories and /admin/products | Product read for lists, publish privileges for edits. Version -1 creates and nonnegative versions check for stale edits. |
| GET, POST | /admin/inventory | Read lots and recent movements or move stock with adjust and update privileges. |
| GET, POST | /customer/shortlist | Requires showroom access. Read or change the signed-in account's own items, up to 30. |
| GET, POST | /customer/inquiries | Customer history and idempotent consent-based inquiry creation with a request UUID. |
| GET, POST | /admin/inquiries | Read or update private sales records with inquiry permissions. Transitions require the current version. |
| GET | /public/home | Published heading and description. Requires SHOWROOM in private mode. |

POST uses application/x-www-form-urlencoded and X-CSRF-TOKEN from a fresh token request. Carry the HttpOnly SESSION cookie automatically. Never store the cookie in scripts. On authentication changes retrieve a new token. Calls in the browser are same-origin. The proxy expects a known request length up to 8192 bytes.

Spring errors use status, code and correlationId. The proxy can reject a request before Spring with 403, 404, 413 or 415 or return UNAVAILABLE on transport failure. A 429 indicates temporary throttling. OpenAPI exposure is disabled until access policy and endpoint annotations are complete.
