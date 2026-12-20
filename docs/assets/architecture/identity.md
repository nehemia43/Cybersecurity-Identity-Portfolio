# Identity & privileged access

Status: In progress.

## Requirement
Separate employee, administrator, application, and deployment identities around the smallest required access.

## Design decision
Use workload identity for service access and scoped, temporary administration. Separate authentication from authorization.

## Current evidence
Key Vault allow → deny → restore is recorded. Bastion SSH worked during a one-hour JIT window. A fresh connection failed after expiry while the VM was running and the temporary allow rule was absent. Activity Log correlation is pending.

## Next implementation
Correlate the JIT request with Azure Activity Log records, test direct public SSH separately, and complete the human and application access matrix. Okta and CyberArk extensions need separate product-specific evidence.

## Acceptance test
An approved action succeeds, an unassigned action fails, and a new administration connection fails after the approved window.

## Interview discussion
Explain the requirement, trust boundary, alternatives, rejected option, expected failure, observed evidence, limitations, cost and rollback. Separate work already tested from proposed improvements.
