# GCP Lab 02 · Investigating Secret Manager reads

**Two requests, one expected denial.** I used the two service accounts from [Lab 01](../gcp-lab-01/) to test whether I could trace a secret read back to the identity and IAM decision. Both requested the latest version of the same synthetic secret, `lab-test-secret`.

| UTC on Dec 20, 2026 | Service account | Audit evidence | Decision |
| --- | --- | --- | --- |
| 04:02:40.168 | `lab-secret-reader` | `secretmanager.versions.access` granted, INFO | Allowed |
| 04:02:41.385 | `lab-secret-denied` | Status 7, permission denied, ERROR | Expected alert |

[Python detector](gcp_audit_detector.py) · [Original Cloud Shell report](gcp_lab02_security_report.txt)

## Investigation

I enabled Data Read audit logging for the Secret Manager API, then repeated the access tests using service account impersonation. Filtering on ERROR found the denial but hid the successful request a second earlier. I removed the severity filter and ran this query in Logs Explorer.

```text
protoPayload.serviceName="secretmanager.googleapis.com"
protoPayload.methodName="google.cloud.secretmanager.v1.SecretManagerService.AccessSecretVersion"
```

I checked the principal, resource, permission and status against the test plan. The denial matched the identity deliberately left without access. An unexpected denial would warrant checking the caller and delegation chain against the workload's approved permissions.

## Reproduce the report

In Cloud Shell, confirm the active project with `gcloud config get-value project`. Use an identity with permission to read Data Access logs. For another run, edit the UTC bounds and secret filter in the script to match the test.

```bash
python3 gcp_audit_detector.py
```

The published script reconstructs the lab logic with separate classification and reporting functions. It reads historical logs and prints account names without email domains. It never requests secret values. A successful result requires a matching grant and no error. Status 7 triggers an alert. Other outcomes go to review. Zero matches mean there is no evidence in that window.

This is a manual, fixed-window check. The alert appeared in terminal output. No continuous monitoring or external notifications were configured.

## Cleanup verified

I removed the temporary Service Account Token Creator grants from both lab identities and the Secret Accessor grant from the test secret. I read each resource policy again and found no direct bindings. This check covers resource-level grants only. I retained the lab resources and audit configuration.
