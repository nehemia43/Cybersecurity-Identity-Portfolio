# GCP Lab 03 · From denied secret read to email alert

**Google Cloud Monitoring opened a warning about 30 seconds after Secret Manager blocked the test request.** I received the email, matched the incident to the audit log, acknowledged it and closed it after confirming the denial was expected.

[Logs Explorer query](denied-read.lql) · [Incident timeline](timeline.csv) · [Portfolio](https://nehemia43.github.io/Cybersecurity-Identity-Portfolio/architecture.html#gcp-lab-03)

## What triggered the alert?

I reused the [Lab 02 audit configuration](../gcp-lab-02/) and created a log-based policy named `GCP-Security-Unauthorized-Secret-Access`. It matches status code 7 on Secret Manager's AccessSecretVersion method for versions of one synthetic secret, `lab-test-secret`. The alert covers any caller matching that filter. It does not establish that a caller obtained the secret.

| Setting | Lab configuration |
| --- | --- |
| Severity | Warning |
| Channel | GCP-Security-Alerts (email) |
| Minimum interval between notifications | 5 minutes |
| Automatic closure | 30 minutes |

## Two permission errors, different outcomes

The first attempt failed at `iam.serviceAccounts.getAccessToken`. The operator could not yet impersonate the test identity, so the request never reached Secret Manager. I checked the temporary grant and retried without adding any secret access.

The retry reached Secret Manager as `lab-secret-denied`. Its missing `secretmanager.versions.access` permission produced the event the policy was designed to detect.

## Incident record · December 20, 2026 UTC

| Observation | Evidence |
| --- | --- |
| 05:02:16.097 | The audit log recorded a denied read of the latest version. |
| 05:02:46 | Monitoring opened a warning for the matching service and method. |
| Email received | Policy name and method matched the incident. Exact delivery time was not measured. |
| Acknowledged, then closed | The console showed a final duration of 6 minutes 37 seconds. |
| 05:11:55 | After removing the temporary Token Creator grant, the service account policy showed no direct bindings. |

The observed detection delay comes from a single test. The incident duration measures time from opening to closure. The alert policy remained enabled for future tests.

## Repeat the check

1. Enable Secret Manager Data Read audit logging in an isolated test project. Confirm a controlled denial appears in Logs Explorer with the [saved filter](denied-read.lql).
2. Create a log alert from that filter, attach an approved email channel and save the policy.
3. Generate a fresh denied read with a test identity that lacks access. Verify which permission failed.
4. Match the log's principal, resource, method and time to the expected test. Confirm the warning and email separately. Investigate any unexpected caller before closing.
5. Remove temporary impersonation grants and recheck the service account policy.

The timeline is a transcription of the lab evidence. Original screenshots stay private because they contain account and project identifiers.
