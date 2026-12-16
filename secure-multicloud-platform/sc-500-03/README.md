# SC-500-03 | Time-limited SSH through Azure Bastion

**Passed on December 16, 2026 (UTC).** I verified that I could start an SSH session during a one-hour Just-in-Time (JIT) window and that a new session failed after expiry while the Linux VM was still running.

## What I tested

Could an administrator reach a Linux VM for maintenance without leaving SSH open permanently? I used Azure Bastion Developer for the connection and Microsoft Defender for Cloud JIT to control when the network security group (NSG) allowed traffic. Linux still required a valid account and password.

| Stage | Expected behavior | What I observed |
| --- | --- | --- |
| Before the request | SSH blocked | The priority 4096 rule denied inbound port 22. |
| During the window | Only the requested source gets the temporary exception | A priority 100 rule allowed TCP port 22 from the single Bastion source address (/32). It took precedence over the deny rule. |
| Sign-in | A valid Linux user can start a session | I checked the username, hostname, UTC time and SSH connection details in the Bastion terminal. |
| After expiry | New sessions blocked | The temporary allow rule disappeared. The deny rule remained. I confirmed the VM was running and a fresh Bastion connection reported the target was unreachable. |
| Cleanup | Release VM compute | I stopped the VM and verified **Stopped (deallocated)** in Azure Overview. |

## How I checked the evidence

The Azure Activity Log recorded the JIT request as accepted at 03:49:58 UTC. Linux recorded the first successful SSH login at 03:59:18 UTC, 9 minutes and 20 seconds later. For the 04:05:09 UTC session, I matched the source address and client port from `SSH_CONNECTION` to the accepted login in `journalctl`. All times are December 16 UTC.

An earlier login failed because I used an invalid Linux username. I checked the local account with `getent passwd` and used the SSH logs to distinguish a login failure from a network block. Keeping the VM running for the final test ruled out shutdown as the reason the connection failed.

## Limits and next steps

I tested new Bastion connections. I did not test whether an existing session would end or whether direct public SSH was reachable. The Activity Log timestamp records request acceptance. I did not capture the precise rule removal time. A repeat test could collect timestamped NSG changes. VM deallocation does not confirm removal of storage or other billable resources.

[Identity design](../identity.md) · [Validation register](../validation-register.md)
