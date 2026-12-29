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

## [Screenshot gallery](https://nehemia43.github.io/Cybersecurity-Identity-Portfolio/gcp-lab-04.html)

25 screenshots in lab order. Sensitive fields are masked. The early drafts show intermediate steps. Screenshot 20 records a policy change. Screenshot 19 shows the successful read.

<details>
<summary>Project and federation (1–7)</summary>

**01 · Google Cloud project selected**

![Google Cloud project selected](../../docs/assets/gcp-lab-04/lab04-01.png)

**02 · Confirming the project scope**

![Confirming the project scope](../../docs/assets/gcp-lab-04/lab04-02.png)

**03 · Creating the workload identity pool**

![Creating the workload identity pool](../../docs/assets/gcp-lab-04/lab04-03.png)

**04 · GitHub Actions OIDC issuer and audience**

![GitHub Actions OIDC issuer and audience](../../docs/assets/gcp-lab-04/lab04-04.png)

**05 · First draft of the mappings before correcting rows 4 and 5**

![First draft of the mappings before correcting rows 4 and 5](../../docs/assets/gcp-lab-04/lab04-05.png)

**06 · Corrected mappings and main branch condition**

![Corrected mappings and main branch condition](../../docs/assets/gcp-lab-04/lab04-06.png)

**07 · Enabled pool and GitHub provider**

![Enabled pool and GitHub provider](../../docs/assets/gcp-lab-04/lab04-07.png)

</details>

<details>
<summary>Service account and scope (8–13)</summary>

**08 · Creating the dedicated reader**

![Creating the dedicated reader](../../docs/assets/gcp-lab-04/lab04-08.png)

**09 · Reader enabled with no service account keys**

![Reader enabled with no service account keys](../../docs/assets/gcp-lab-04/lab04-09.png)

**10 · Granting read access on one test secret**

![Granting read access on one test secret](../../docs/assets/gcp-lab-04/lab04-10.png)

**11 · Reviewing federation and impersonation options**

![Reviewing federation and impersonation options](../../docs/assets/gcp-lab-04/lab04-11.png)

**12 · Draft filter before replacing the attribute name with its value**

![Draft filter before replacing the attribute name with its value](../../docs/assets/gcp-lab-04/lab04-12.png)

**13 · Restricting impersonation to a single repository ID**

![Restricting impersonation to a single repository ID](../../docs/assets/gcp-lab-04/lab04-13.png)

</details>

<details>
<summary>GitHub workflow (14–17)</summary>

**14 · Planning the authentication flow before writing YAML**

![Planning the authentication flow before writing YAML](../../docs/assets/gcp-lab-04/lab04-14.png)

**15 · Manual workflow and OIDC permissions**

![Manual workflow and OIDC permissions](../../docs/assets/gcp-lab-04/lab04-15.png)

**16 · Workflow committed on main**

![Workflow committed on main](../../docs/assets/gcp-lab-04/lab04-16.png)

**17 · Checking key status before the test**

![Checking key status before the test](../../docs/assets/gcp-lab-04/lab04-17.png)

</details>

<details>
<summary>Allowed run and policy log (18–20)</summary>

**18 · Run 1 succeeded on main**

![Run 1 succeeded on main](../../docs/assets/gcp-lab-04/lab04-18.png)

**19 · Run 1 confirmed keyless access to the test secret**

![Run 1 confirmed keyless access to the test secret](../../docs/assets/gcp-lab-04/lab04-19.png)

**20 · IAM policy change recorded in Admin Activity**

![IAM policy change recorded in Admin Activity](../../docs/assets/gcp-lab-04/lab04-20.png)

</details>

<details>
<summary>Branch test and cleanup (21–25)</summary>

**21 · Test branch matches main before the comparison**

![Test branch matches main before the comparison](../../docs/assets/gcp-lab-04/lab04-21.png)

**22 · Run 2 queued on main before the branch test**

![Run 2 queued on main before the branch test](../../docs/assets/gcp-lab-04/lab04-22.png)

**23 · Run 3 rejected during token exchange**

![Run 3 rejected during token exchange](../../docs/assets/gcp-lab-04/lab04-23.png)

**24 · Run 3 tied to unauthorized-test**

![Run 3 tied to unauthorized-test](../../docs/assets/gcp-lab-04/lab04-24.png)

**25 · Before and after removal of the two direct grants**

![Before and after removal of the two direct grants](../../docs/assets/gcp-lab-04/lab04-25.png)

</details>

[View the portfolio case study](https://nehemia43.github.io/Cybersecurity-Identity-Portfolio/architecture.html#gcp-lab-04)
