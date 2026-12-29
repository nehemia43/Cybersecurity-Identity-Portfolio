# GCP Lab 04 · Keyless access from GitHub Actions

**December 29, 2026 · Controlled lab with a test secret**

Could the same workflow read a secret from main and be blocked from another branch? I ran the [same workflow at commit 481469f](../../.github/workflows/gcp-workload-identity.yml) twice for comparison. Both outcomes matched the policy.

| GitHub run | Branch | Observed result |
|---|---|---|
| [#1](https://github.com/nehemia43/Cybersecurity-Identity-Portfolio/actions/runs/52453487900) | `main` | The workflow read the latest test version and discarded the value. |
| [#3](https://github.com/nehemia43/Cybersecurity-Identity-Portfolio/actions/runs/52456984314) | `unauthorized-test` | Google Security Token Service rejected the credential at token exchange. The secret read was skipped. |

## How I limited access

1. GitHub Actions requested an OIDC token with `id-token: write`. The job needed no stored Google service account key.
2. The Workload Identity Federation provider checked the numeric owner ID, numeric repository ID and `assertion.ref == "refs/heads/main"`.
3. I granted the matching repository principal set Workload Identity User on `github-lab-reader`. I scoped Secret Manager Secret Accessor to `lab-test-secret`.
4. The workflow redirected the secret to `/dev/null` and reported the command result.

## Evidence and interpretation

At 05:04:13 UTC, the Secret Manager Data Access log identified `github-lab-reader`, method `AccessSecretVersion`, permission `secretmanager.versions.access`, `DATA_READ` and `granted: true`. A successful `SetIamPolicy` entry records a policy change and cannot prove a read.

The [failed authentication step](https://github.com/nehemia43/Cybersecurity-Identity-Portfolio/actions/runs/52456984314/job/162276496313#step:3:16) reported “The given credential is rejected by the attribute condition.” The reason matters. A broken runner or missing secret would also produce a red workflow without testing branch isolation.

Both branches used the same commit. This comparison tests the branch condition for this repository. It does not independently test the owner or repository checks, or restrict access to a single workflow on main.

## IAM cleanup verified

On December 29, 2026 at 05:51 UTC, I verified removal of Secret Manager Secret Accessor for the lab reader on the test secret and Workload Identity User for the repository on the service account. Both resource policies returned only an etag and version. This check covers direct bindings. I then disabled the dedicated workload identity pool and confirmed `disabled: true`. I deleted `unauthorized-test` after verifying its commits were already on `main`. The workflow and run history remain available for review.

[View the portfolio case study](https://nehemia43.github.io/Cybersecurity-Identity-Portfolio/architecture.html#gcp-lab-04)
