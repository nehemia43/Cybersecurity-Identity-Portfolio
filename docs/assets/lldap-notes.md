# LLDAP — Access with boundaries

Author: Nehemia F. Shury

## Evidence status

This is a written summary of the original portfolio, not an original log, screenshot, or independent verification. The source reports the outcomes below. Original captured artifacts are pending.

## Business requirement

Provide a Tier 1 analyst with a directory identity while separating that identity from directory administration.

## Environment

- LLDAP v0.6.2 in an isolated lab.
- User: `analyst1`.
- Scoped group: `soc-tier1-readonly`.
- Administrative group: `lldap_admin`.

## Configuration notes from the source

1. Map the web administration and LDAP bind surfaces.
2. Create the analyst identity and scoped group.
3. Assign the analyst to the scoped group; exclude it from `lldap_admin`.
4. End the administrator session and test using the analyst identity.
5. Re-audit privileged membership using the administrator identity.

## Reported validation

| Check | Intended result | Source status |
| --- | --- | --- |
| View own profile | Allow | Original notes report success; raw capture pending |
| Perform directory administration | Deny | Original notes report blocking; per-action evidence pending |
| Membership in lldap_admin | Excluded | Original notes report exclusion |
| Connected application authorization | Application-specific | Not established by this lab |

## Limits and next steps

A custom group name alone does not enforce read-only permissions in a connected application. Configure and test the consuming application's authorization mapping separately.

Retain timestamped original captures for each allowed and denied operation. Document the test identity and session context, expected result, actual result, and artifact location.

Before production use, review encrypted transport, credential handling, session behavior, and logging. This document does not claim a production deployment or a quantified security improvement.
