# AgencyOS Control · Builder Demo

AgencyOS Control is an Android control panel for following agent work, shared milestones, and app releases. This clean-room, browser-based demo illustrates a small slice of the product. **All data and roles are simulated; no real backend, accounts, push notifications, APKs, or inference are connected.**

## Try it in under a minute

1. Assign the sample release-readiness mission to Dev.
2. Submit sample evidence, then approve it as Jefatura (technical lead).
3. Reload to see the locally persisted revision and activity log. Use **Reset demo** to start over.
4. Open the integration map and verify the SHA-256 of the sample update metadata. This is not an APK or a signature check.

Run locally (no install or credentials):

```sh
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://localhost:8000
node --test core.test.js
```

## How services fit together

| Service | Role in AgencyOS | Connection boundary |
| --- | --- | --- |
| Android (Kotlin/Compose) | RoadMap, Supervisor and update UI | Authenticate against the authorized HTTPS backend; store grants securely; no admin credentials in the app. |
| Cloudflare Workers | Authorized operations for the app and agents | Validate caller, scope and revocation before forwarding; keep server credentials in managed secrets. |
| Supabase/PostgreSQL | Shared RoadMap state, revisions and audit history | Connect through the Worker and Hyperdrive with least privilege; revision checks prevent stale writes and idempotency prevents replay duplicates. |
| MCP | Agent-facing RoadMap operations | Bind each caller to its own delegated identity; keep read, update and executable actions distinct. |
| Firebase Cloud Messaging | Push notifications to registered Android installations | Send through the backend using the authorized project. Provider acceptance and device acknowledgement are separate events. |
| Google Drive / OTA | Private signed APKs and release metadata | Backend serves authorized metadata and downloads. The app checks digest and signing identity; the Android installer remains in charge. |

To connect an independent implementation, set up these components in a separate test environment, define the operation contracts and scopes, and verify isolation, revocation, idempotency, and signed-update rejection before allowing real access. This repository is not a production installer and includes no live endpoints or private source.

## Proposed use of Grok Build

Use Grok Build to improve test coverage for stale revisions and reconnects, review Android regressions, and turn verified changes into concise release notes. Start with this public sandbox; no production access or billed API calls are needed to try the demo.
