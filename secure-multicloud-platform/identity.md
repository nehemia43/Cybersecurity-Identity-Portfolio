# Identity & privileged access

Status: In progress.

## Requirement
Separate employee, administrator, application, and deployment identities around the smallest required access.

## Design decision
Use workload identity for service access and scoped, temporary administration. Separate authentication from authorization.

## Current evidence
Key Vault allow → deny → restore is recorded. [Bastion and JIT](sc-500-03/README.md) passed the fresh connection test on December 16, 2026. Azure recorded the request, Linux recorded successful logins during the window, and a new connection failed after expiry while the VM was running.

## Next implementation
Capture the exact rule removal time on a repeat run and complete the human/application access matrix. Okta and CyberArk extensions need separate product-specific evidence.

## Acceptance test
An approved action succeeds, an unassigned action fails, and a new administration connection fails after the approved window.

## Interview discussion
Explain the requirement, trust boundary, alternatives, rejected option, expected failure, observed evidence, limitations, cost and rollback. Separate work already tested from proposed improvements.
