# IaaS and SaaS management through CI/CD

**Status: Planned build.** This project extends the Secure Multi-Cloud Business Platform after the SC-500 labs. Existing Key Vault and data-access tests provide a foundation.

## Objective
Use reviewed code and repeatable pipelines to manage a small Azure infrastructure environment and a test identity or SaaS configuration.

## Planned stages
1. Inventory the existing lab and select a small, disposable scope. Define a virtual network and network security rules in Terraform.
2. Create a GitHub Actions pull request workflow for formatting, validation, security scanning and a reviewed deployment plan. Demonstrate a deliberately unsafe SSH rule being blocked.
3. Configure a dedicated infrastructure identity with narrowly scoped Azure permissions and GitHub OIDC federation. Protect deployments with a reviewer gate where the repository plan supports it.
4. Use a separate identity and workflow for a test Entra group and application assignment, or a supported SaaS integration. Determine the least privileges and consent requirements for the chosen operation before enabling it.
5. Verify deployed settings and test identity assignments through independent read-back checks. Record failures, cleanup and recovery procedures.

## Evidence and interview preparation
Capture sanitized screenshots of the pull request, plan, blocked test, approval and verification results. Explain the purpose of each control, why the identities are separate, and what a failed check demonstrates. Do not include credentials, tokens or sensitive tenant details in the repository.

## Acceptance criteria
- A safe proposed change passes validation and a reviewed deployment produces the expected lab configuration.
- A deliberately unsafe SSH rule is rejected before deployment.
- The test identity configuration is applied and independently verified using the selected service's supported APIs.
- Permissions, actual costs, prerequisites and limitations are documented from the implemented environment.
