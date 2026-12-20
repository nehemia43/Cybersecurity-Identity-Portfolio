# GCP Lab 01 · Who can read a secret?

**Two checks passed in Google Cloud Shell on December 19, 2026.** I used Python to request the same synthetic secret as two different service accounts. Only the reader could retrieve it.

[Python test](gcp_security_test.py) · [Cloud Shell results](gcp_lab01_results.txt) · [Validation register](../validation-register.md)

| Service account | Grant on `lab-test-secret` | Expected | Observed |
| --- | --- | --- | --- |
| `lab-secret-reader` | Secret Manager Secret Accessor | Allow | Allowed |
| `lab-secret-denied` | None | Deny | Denied on `secretmanager.versions.access` |

## Why the first denial mattered

My first attempt failed at `iam.serviceAccounts.getAccessToken`. That error meant the caller could not assume the reader identity. It told me nothing about whether the reader could access the secret.

I gave my operator account a two-hour Service Account Token Creator grant on each lab account. I created no service account keys. I then tested both accounts against the same secret version. The script discards the payload and only counts a denial as a pass when the error identifies the Secret Manager access permission. An impersonation failure produces `ERROR`.

## Reproduce in a lab project

Use Python 3 and an authenticated gcloud CLI. Enable Secret Manager and the IAM Service Account Credentials API. Create both identities and a synthetic secret with an enabled version. Apply the grant above at the secret level and authorize the operator to impersonate the two lab accounts.

Confirm the active project before running these commands from this directory.

```bash
gcloud config get-value project
export GOOGLE_CLOUD_PROJECT="$(gcloud config get-value project)"
python3 gcp_security_test.py
```

The public script reads the project ID from the environment. The results file transcribes the captured Cloud Shell run. The two checks cover reading one secret at test time. They do not establish write permissions, audit logging, or cleanup.
