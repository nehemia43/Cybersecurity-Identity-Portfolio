# Azure security lab expansion

**Status: Planned.** Three builds extend the Secure Multi-Cloud Business Platform. The SC-500 Bastion rerun remains the next hands-on checkpoint. Earlier Key Vault, Blob, SQL, and JIT results stay linked as baseline evidence. Capture fresh evidence during each build and save interview questions for after the build is complete.

## Hybrid SOC Automation and AI Triage

**Flagship chapter:** Detection and incident response. Start with one synthetic SaaS event and one incident.

| Milestone | Build | Evidence to keep |
|---|---|---|
| Custom ingestion | Send mock JSON through the Logs Ingestion API and a DCR to a custom Analytics table ending in _CL. Scope the sender to the DCR. | One submitted event ID and matching KQL result. |
| Hybrid firewall logs | Connect a sandbox Windows server to Azure Arc, enable Azure Monitor Agent, and associate the firewall DCR with the machine. Route to the Sentinel-enabled workspace. | The Arc connection, DCR association, and one expected WindowsFirewall event. |
| Retention | Use the custom table, or DnsEvents if a DNS connector is already in scope. Review cost before temporarily configuring 730 days of Analytics retention. | Read-back of the table tier and Analytics retention, plus the restored setting. |
| Incident workflow | Trigger an automation rule on incident creation, assign a supported test owner, and tag Triage. Confirm Tier 1 group assignment support in the selected portal before promising it. Attach an incident-trigger Logic App with a harmless test action. | One incident showing the owner and tag, the automation run, and the playbook outcome. |
| RBAC | Distinguish the rule author, human playbook operator, Sentinel service identity, and playbook connector identity. Use Microsoft Sentinel Playbook Operator for a manual run. Grant the Sentinel service identity Microsoft Sentinel Automation Contributor on the playbook resource group for automation. Test guest incident assignment with Directory Readers and workspace-scoped Sentinel Responder only in an authorized test tenant. | Allowed and denied actions by persona and role-removal evidence. |
| Security Copilot | Record the platform role, plugin data role, agent setup permissions, agent-specific consent, and supported runtime identity independently. Test a Contributor with and without Sentinel Reader. Assess a scoped user-assigned managed identity where the selected agent supports it. Evaluate phishing triage against the selected agent's documented role requirements. | Role-and-action matrix, sanitized allowed and denied outcomes, and any licensing or consent dependency. |

Use the analytics rule to detect the event. Use the automation rule to assign and tag the incident. Use the playbook for an additional action that needs a workflow. Security Store partner agents can require Global Administrator approval depending on the data they access. Check the specific agent before granting privileges. Review ingestion, retention, Logic App, and Copilot costs before activation.

[Firewall log collection](https://learn.microsoft.com/en-us/azure/azure-monitor/agents/data-sources-firewall-logs) · [Table retention](https://learn.microsoft.com/en-us/azure/sentinel/manage-table-tiers-retention) · [Sentinel roles](https://learn.microsoft.com/en-us/azure/sentinel/roles) · [Automation rules](https://learn.microsoft.com/en-us/azure/sentinel/create-manage-use-automation-rules) · [Copilot plugin roles](https://learn.microsoft.com/en-us/copilot/security/authentication) · [Agent approval](https://learn.microsoft.com/en-us/copilot/security/agents-manage)

## Zero Trust Network Storage and AKS Security

**Flagship chapters:** Cloud foundations and application data protection. Add these as new tests alongside the existing private Blob and SQL read/write evidence.

| Milestone | Build | Evidence to keep |
|---|---|---|
| Storage firewall | On a disposable account, use default deny with selected networks. Enable the appropriate Storage service endpoint for the allowed subnet and add a supported public source IP rule. Keep the second subnet outside the allowlist. Use equivalent data permissions for each client and confirm each request targets the public endpoint. | DNS and endpoint evidence plus an allowed subnet read, an allowed public-source read, and a denied second-subnet read. Document any regional limitations on the IP rule. |
| Private endpoint and NSG | Add Blob Private Link and private DNS as a separate phase. Compare results from both subnets. Test the Storage service-tag rule as an observation. For a controlled private denial, use an applicable NSG rule that targets the private endpoint path and verify effective policy. Enable private endpoint subnet network policies if testing an NSG at that subnet. | Private IP resolution, rule direction and scope, and authorized upload results. Test container creation separately with its own permission check. |
| Azure Files and SQL auditing | Use Microsoft Entra Kerberos for a supported Azure Files SMB share as a separate identity lab. For portal-configured Azure SQL auditing, use a supported Standard storage destination in the same region. | An authorized SMB access result, a denied access result, and an audit record correlated to a synthetic SQL action. |
| AKS secret mount | Use the Secrets Store CSI Driver and workload identity to mount a synthetic Key Vault secret or certificate into an approved pod. Test an identity without the required Key Vault permission. | Mount status and explicit denial with the secret value redacted. Record cluster and private endpoint cleanup. |

[Storage firewall](https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security) · [Storage private endpoints](https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints) · [Private endpoint network policies](https://learn.microsoft.com/en-us/azure/private-link/disable-private-endpoint-network-policy) · [Azure Files identity options](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-active-directory-overview) · [Azure SQL audit setup](https://learn.microsoft.com/en-us/azure/azure-sql/database/auditing-setup) · [AKS Key Vault CSI identity options](https://learn.microsoft.com/en-us/azure/aks/csi-secrets-store-identity-access)

## Multicloud CSPM Vulnerability Management and Policy as Code

**Flagship chapters:** Foundations and governance, with the policy artifacts reused in secure delivery. Start with a scoped policy exercise. Gate subscription-level paid plans and AWS onboarding on sandbox access, expected charges, and cleanup.

| Milestone | Build | Evidence to keep |
|---|---|---|
| Compliance baseline | Check whether the sandbox offers CIS Microsoft Azure Foundations Benchmark v2.0.0. Record the version actually assigned and inspect applicable results. | Assignment and initial compliance snapshot with the scope documented. |
| Policy as code | Add a sandbox guardrail for a supported custom RBAC restriction and test it with an authorized identity that can otherwise perform the action. On an initiative assignment, attach a noncompliance message to the specific member using its policyDefinitionReferenceId. | A blocked disposable request with the governance wiki message, a compliant request that passes, and another member policy showing its own message. |
| Defender plans and scanning | Record existing plans and cost before enabling any subscription-wide plan. Map Defender for Servers, Key Vault, Storage, and CSPM to the resources and features each actually covers. Agentless machine scanning requires Defender CSPM or Defender for Servers Plan 2. | Plan state, scan coverage, and one sanitized finding or a documented no-finding result. |
| AWS posture and paths | Connect an authorized disposable AWS account only when approved. Review attack-path evidence reported by Defender CSPM. Record Azure and AWS paths separately unless a finding shows a real connection between them. Treat the path as a prioritization signal and validate remediation through a fresh posture assessment. | Sanitized path, why the resource matters, remediation, and read-back after evaluation. |

[Defender agentless scanning requirements](https://learn.microsoft.com/en-us/azure/defender-for-cloud/enable-agentless-scanning-vms) · [Defender attack path analysis](https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-attack-path) · [Azure Policy assignment messages](https://learn.microsoft.com/en-us/rest/api/policy-authorization/policy-assignments/create)
