(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const config = window.PORTFOLIO || {};
  const projects = {
    lldap: {
      title: 'IAM LDAP Lab: Create Your First Group Policy', category: 'Identity & access · LLDAP', status: 'Completed lab · Walkthrough available',
      video: 'assets/lldap-walkthrough.mp4',
      summary: 'Separating a Tier 1 analyst identity from directory administration, with explicit checks for allowed and denied actions.',
      environment: 'LLDAP v0.6.2 · Isolated lab · Non-admin test identity',
      notice: 'Completed lab with a recorded walkthrough supplied by the portfolio owner. Individual access-test results below remain reported outcomes until linked to specific captures or logs.',
      problem: 'A Tier 1 analyst needs a directory identity without the ability to administer other users or change directory policy. The lab explores a narrow access boundary and records how it should be checked.',
      decision: 'Keep the analyst out of the privileged lldap_admin group and assign a dedicated group for the intended scope. A custom group name does not itself enforce application permissions: downstream applications require their own authorization mapping and testing.',
      implementation: ['Mapped the LLDAP web administration interface and LDAP bind surface in the lab.', 'Created the analyst1 identity and a soc-tier1-readonly group.', 'Assigned analyst1 to the scoped group; the source notes report exclusion from lldap_admin.', 'Ended the administrative session, checked access as analyst1, and re-audited membership using the administrator identity.'],
      tests: [['Self-profile access', 'Allow', 'Original notes report success; raw capture pending.'], ['Directory administration', 'Deny', 'Original notes report blocking; per-action logs pending.'], ['Privileged group membership', 'Excluded', 'Original notes report no lldap_admin membership.'], ['Connected application authorization', 'Application-specific', 'Not established by this directory-only lab.']],
      result: 'The source portfolio describes successful self-profile access and restricted administrative operations for analyst1. The supplied walkthrough is available above for inspection; individual test outcomes have not been independently verified. No production-scale impact or quantified improvement is claimed.',
      limitations: ['This is a lab scenario, not a production deployment.', 'Group membership and application authorization are distinct; validate the consuming application separately.', 'Follow-up hardening: encrypted LDAP transport, secure credential handling, session review, and retained audit logs.', 'Attach timestamped screenshots and actual allowed/denied responses before marking the evidence independently inspectable.'],
      download: 'assets/lldap-notes.md'
    },
    keycloak: {
      title: 'One identity. Scoped trust.', category: 'Identity & access · Keycloak', status: 'Design outline',
      summary: 'A design for isolated identity realms, scoped roles, and controlled authentication.',
      environment: 'Keycloak · Dedicated realm · OIDC / SAML scope',
      notice: 'Design and validation plan. The original material supplies an outline, not exported configuration or test results. The steps below are proposed work, not completed results.',
      problem: 'Application users need a consistent sign-in experience while administrative control and tenant identities remain separated.',
      decision: 'Use a dedicated enterprise realm instead of placing application identities in the master realm. Define roles around required actions and validate authorization in the application as well as authentication at the identity provider.',
      implementation: ['Create a dedicated realm and document the tenant boundary.', 'Define the intended OIDC or SAML client, redirect destinations, and assigned roles.', 'Configure password rules and brute-force protection; record the chosen thresholds and recovery behavior.', 'Use separate administrative and ordinary identities for access testing.'],
      tests: [['Assigned user sign-in', 'Allow', 'Capture the login outcome and application session.'], ['Unassigned privileged action', 'Deny', 'Capture the application response with the user’s role context.'], ['Repeated invalid authentication', 'Policy-defined response', 'Record attempts, threshold, lockout duration, and recovery.'], ['Realm separation', 'No unintended cross-realm access', 'Check both identity and administrative boundaries.']],
      result: 'No measured results are published. Completion requires the realm configuration, a role-to-resource mapping, and a recorded validation run.',
      limitations: ['A successful SSO login alone does not prove application authorization.', 'Lockout policy must balance abuse resistance and legitimate account recovery.', 'Sanitize tokens, client secrets, and user details before publishing evidence.']
    },
    openscap: {
      title: 'Turn drift into decisions.', category: 'Governance · OpenSCAP', status: 'Planned validation',
      summary: 'A planned configuration assessment connecting benchmark findings to prioritized remediation.',
      environment: 'Ubuntu 24.04 target · FIN-APP-02 lab server · CIS assessment scope',
      notice: 'Assessment plan. No scan report, compliance score, remediated finding, or control certification is claimed.',
      problem: 'A payroll server needs a documented configuration baseline and an understandable process for identifying drift and reviewing remediation.',
      decision: 'Select compatible benchmark content and document the exact profile before scanning. Review findings against the server’s business function instead of treating every finding as an automatic remediation instruction.',
      implementation: ['Record operating-system details, benchmark content version, selected profile, and exclusions.', 'Run a baseline assessment in the lab and retain the original report.', 'Triage findings by exposure, operational impact, and remediation effort.', 'Apply reviewed changes in a controlled environment and rerun the same assessment.'],
      tests: [['Baseline capture', 'Reproducible scan', 'Retain profile, command, timestamp, and report.'], ['Priority remediation', 'Expected finding changes', 'Compare before/after evidence for each selected rule.'], ['Application function', 'No unintended regression', 'Check payroll application behavior after changes.'], ['Exceptions', 'Documented rationale', 'Record unresolved findings, owner, and review date.']],
      result: 'The original portfolio provides the scenario. Scan execution and before/after findings remain to be documented.',
      limitations: ['A benchmark scan is not an ISO 27001 certification or complete audit.', 'Benchmark compatibility and the exact profile must be established for the target.', 'Business exceptions should be explicit and supported by a rationale.']
    },
    azure: {
      title: 'SC-500: Cloud and AI security engineering.', category: 'Track 2 · Microsoft Cloud & AI Security Engineer', status: 'Labs 500-01 and 500-02 validated',
      summary: 'A five-lab engineering track for protecting secrets, data platforms, compute, AI agents, and cloud security posture across Microsoft Azure.',
      environment: 'Azure Key Vault · Managed Identity · Private Link · Bastion · Defender for Cloud · Sentinel',
      notice: 'Lab 500-01 functional tests are verified with captured private DNS and allow, deny, restore results. Lab 500-02 also has captured private-read, write-denial, transport, and SQL public-network results. Labs 500-03 through 500-05 remain planned.',
      problem: 'Extend identity-first security into Azure workloads so applications can use secrets without exposing them, data services remain private, management access is temporary, AI agents operate within defined boundaries, and configuration drift produces actionable security findings.',
      decision: 'Build five evidence-driven labs. Each lab begins with a business requirement, applies a focused technical control, and captures both an allowed result and a blocked or alerted result.',
      implementation: ['LAB 500-01 — Azure Key Vault & Secret Governance: deploy a vault, grant narrow data-plane RBAC to a system-assigned managed identity, disable public network access, and prove an authorized retrieval plus 403 denial.', 'LAB 500-02 — Secure Storage, SQL & Private Networking: enforce HTTPS, firewalls, Private Endpoints, and prove private connectivity plus blocked public access.', 'LAB 500-03 — JIT VM Access & Azure Bastion: remove standing SSH/RDP exposure and prove temporary audited access plus closed ports by default.', 'LAB 500-04 — AI Workload & Non-Human Agent Security: scope Copilot and agent identities, analyze data exposure, and prove authorized AI use plus blocked unauthorized access.', 'LAB 500-05 — Cloud Posture Management & Threat Hunting: use Defender for Cloud CSPM and Sentinel to prove compliant resources plus a finding or incident for simulated drift.'],
      tests: [['500-01 / authorized workload identity', 'Allow', 'Verified HTTP 200; value and token omitted.'], ['500-01 / read role removed', '403 Forbidden', 'Verified denial, followed by HTTP 200 after restoring the role.'], ['500-01 / unauthorized network path', 'Deny', 'Public access configured disabled; separate runtime denial test pending.'], ['500-02 / private data path versus public endpoint', 'Allow / Deny', 'Verified private reads, denied writes, HTTPS enforcement, and explicit SQL public-network denial.'], ['500-03 / approved JIT window versus standing exposure', 'Allow / Closed', 'Capture the request window and closed default ports.'], ['500-04 / authorized agent versus unauthorized data access', 'Allow / Block', 'Preserve scoped result and DSPM or access-denial evidence.'], ['500-05 / compliant configuration versus simulated drift', 'Pass / Alert', 'Capture benchmark status and resulting Defender or Sentinel finding.']],
      result: 'Lab 500-01 verified private DNS, managed-identity secret retrieval (HTTP 200), denial after role removal (HTTP 403), and restored access (HTTP 200). The VM is deallocated. Full cleanup and a separate public-network denial test remain pending.',
      limitations: ['Never publish secret values, tokens, connection strings, subscription identifiers, or sensitive IP addresses.', 'RBAC and network changes can require propagation time; record observed timing.', 'Private Endpoints require correct private DNS resolution as well as endpoint approval.', 'Defender and Sentinel features can create Azure charges; review the subscription before enabling paid plans.'],
      references: [{label:'Microsoft: Azure RBAC troubleshooting',url:'https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshooting'},{label:'Microsoft: SC-500 study guide',url:'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-500'}]
    },
    azure50001: {
      title: 'Secrets without password exposure.', category: 'SC-500 · Lab 500-01 · Key Vault', status: 'Functional tests verified · Walkthrough available',
      video: 'assets/key-vault-managed-identity-walkthrough.mp4',
      poster: 'assets/key-vault-poster.jpg', captions: 'assets/key-vault-captions.vtt',
      download: 'assets/key-vault-voiceover-script.md', completed: true,
      summary: 'A workload retrieves a disposable secret using managed identity over Private Link, with observed allow, deny, and restored-access results.',
      environment: 'Azure Key Vault · Managed Identity · Azure RBAC · Private Endpoint',
      notice: 'Recorded screenshot evidence with generic synthesized draft narration. Functional tests are complete; full cleanup and a separate public-network denial test remain pending.',
      problem: 'An enterprise web application needs a database credential, but developers and administrators must not store it in source code or routinely view it.',
      decision: 'Store the credential in Azure Key Vault, enable Azure RBAC, grant the workload managed identity only the Key Vault Secrets User role, and restrict the vault to an approved private network path.',
      implementation: ['Deployed the Key Vault in West US with RBAC and public network access disabled.', 'Deployed the VM and approved private endpoint in North Central US.', 'Linked a separate private DNS zone to the actual workload VNet and verified resolution inside the VM.', 'Created a random disposable secret with temporary Secrets Officer access, then removed that role.', 'Tested retrieval using Secrets User, removed the role to observe denial, and restored it to verify recovery.', 'Stopped and deallocated the VM after testing.'],
      tests: [['Private DNS inside the VM', 'Private endpoint resolution', 'Verified with RunShellScript.'], ['Secrets User assigned', 'Allow', 'Observed HTTP 200 / SUCCESS.'], ['Secrets User removed', 'Deny', 'Observed HTTP 403 / Forbidden.'], ['Secrets User restored', 'Allow', 'Observed HTTP 200 / SUCCESS.'], ['Unapproved public-network request', 'Deny', 'Not tested separately; public access configured disabled.'], ['Compute cost control', 'Deallocated', 'Stopped (deallocated) confirmed in VM Overview.']],
      result: 'The same workload completed an allow → deny → restore sequence without printing tokens or secret values. Screenshots document the results. Other deployed resources remain for follow-up work.',
      limitations: ['This is a lab using a disposable secret, not a production application or database integration.', 'The top-level Forbidden response was captured; its inner error code was not recorded.', 'Role changes can require propagation time.', 'Full resource cleanup and a separate public-network denial test remain pending.']
    },
    azure50002: {
      title: 'Private data services without public endpoints.', category: 'SC-500 · Lab 500-02 · Data security', status: 'Functional tests verified · Walkthrough available',
      video: 'assets/private-data-services-walkthrough.mp4', poster: 'assets/data-services-poster.jpg',
      download: 'assets/data-services-voiceover-script.md', completed: true,
      summary: 'On December 15, 2026, I ran a Python report reader on an Azure VM. Its managed identity read one test row through a private endpoint. Azure SQL reported SELECT permission on the table and no INSERT, UPDATE or DELETE permission.',
      environment: 'Azure Storage · Azure SQL · Managed Identity · Private Endpoints · Private DNS',
      notice: 'I checked effective table permissions with HAS_PERMS_BY_NAME. This check changed no data. The earlier SC-500-02 INSERT attempt returned SQL error 229. Full resource cleanup remains pending.',
      problem: 'Approved workloads need data access without public exposure or unnecessary write permissions.',
      decision: 'Disable public access, use private DNS and endpoints, and grant container read access plus SELECT on one SQL table.',
      implementation: ['Disabled Storage public access, shared keys, and anonymous access; required HTTPS and TLS 1.2.', 'Verified private DNS for Blob Storage and SQL from the workload VM.', 'Assigned Storage Blob Data Reader at container scope after removing temporary setup access.', 'Configured Entra-only SQL authentication and repaired the managed identity database mapping.', 'Granted SELECT on dbo.LabEvidence only and tested read and write boundaries.', 'Stopped and deallocated the VM after testing.'],
      tests: [['Blob private read', 'Allow', 'HTTP 200 and content verification passed.'], ['Blob write with Reader', 'Deny', 'HTTP 403 / AuthorizationPermissionMismatch.'], ['Blob insecure transport', 'Deny', 'HTTP 400 / AccountRequiresHttps.'], ['SQL private access', 'Allow', 'Private DNS, TCP 1433, managed identity login, and SELECT passed.'], ['SQL INSERT', 'Deny', 'Permission denied, SQL error 229.'], ['SQL public path from Cloud Shell', 'Deny', 'Explicit Deny Public Network Access rejection.']],
      result: 'Private reads succeeded and write attempts failed for both data services. SQL public access was explicitly rejected. Tokens and table contents were omitted from the evidence.',
      limitations: ['Storage outside-network rejection is supporting evidence; its generic AuthorizationFailure does not isolate the network control by itself.', 'The SQL server is in West US because the subscription blocked creation in North Central US; the private endpoint is in North Central US.', 'SQL auto-pause was configured but not verified. Other resources remain deployed and may incur charges.']
    },
    azure50003: {
      title: 'Temporary administration with a tested access window.', category: 'SC-500 · Lab 500-03 · Compute security', status: 'Expiry tested · Audit pending',
      summary: 'Bastion SSH worked during an approved JIT window. After expiry, a fresh connection failed while the VM was running and the temporary allow rule was absent.',
      environment: 'Azure VM · Bastion Developer · Defender for Servers Plan 2 · JIT · NSGs',
      notice: 'Historical lab evidence, not current resource-state confirmation. A public IP remained associated in the captured configuration. Current cost and cleanup state must be checked.',
      problem: 'Administrators need controlled SSH access without a standing unrestricted allow rule.',
      decision: 'Test the private Bastion management path with a source-restricted JIT window. Remove conflicting permanent rules so they do not bypass the time boundary.',
      implementation: ['Recorded the initial SSH rule and Bastion login.', 'Enabled Defender for Servers Plan 2 after the portal displayed trial availability.', 'Removed the two conflicting custom SSH rules and observed the Defender JIT deny rule.', 'Requested TCP 22 access for one source and one hour; observed a temporary priority-100 Allow rule.', 'Verified hostname and user in a fresh Bastion session during the window.'],
      tests: [['Bastion session', 'Observed success', 'Hostname and user matched the intended VM and account.'], ['Before-window connection', 'Inconclusive timeout', 'Generic browser timeout does not isolate the network control.'], ['JIT request and NSG change', 'Observed', 'One active request and a source-restricted temporary TCP 22 allow.'], ['During-window login', 'Allow', 'Recorded October 16, 2026 at 11:42:03 UTC.'], ['Fresh connection after expiry', 'Connection failed', 'The VM was running, the temporary allow rule was absent, and Bastion reported that the target was unreachable.']],
      result: 'The observed connection outcomes support enforcement on the tested Bastion path. Activity Log correlation, direct public SSH testing, and cleanup verification are pending.',
      limitations: ['Current VM state and Defender trial/billing need verification before resuming.', 'Defender plan cleanup and JIT audit evidence are pending.', 'The expiry test used a fresh connection. Existing sessions can persist after a network rule change.']
    },
    azure50004: {
      title: 'Governed AI agents without excessive data access.', category: 'SC-500 · Lab 500-04 · AI security', status: 'Planned',
      summary: 'Scope Copilot and agent identities, inspect data exposure, and protect AI service endpoints with identity and data controls.',
      environment: 'Copilot Studio · Agent identities · SharePoint · DSPM · Entra ID',
      notice: 'Planned lab. The exact controls depend on tenant licensing and available AI services.',
      problem: 'AI agents must answer authorized business questions without gaining broad access to sensitive SharePoint content or accepting unauthorized external requests.',
      decision: 'Use dedicated non-human identities, narrow resource permissions, approved connectors, data-exposure analysis, and explicit endpoint access boundaries.',
      implementation: ['Create or identify the dedicated agent identity.', 'Grant only the data and actions required by the use case.', 'Review SharePoint and connector exposure before enabling the agent.', 'Apply available data-security and endpoint guardrails.', 'Log agent requests and preserve sanitized allowed and denied outcomes.'],
      tests: [['Authorized user and approved data source', 'Allow', 'Capture a successful scoped response without sensitive content.'], ['Unauthorized user or external identity', 'Block', 'Capture the access denial.'], ['Overexposed sensitive source', 'Detect and remediate', 'Retain the DSPM or governance finding and corrective action.']],
      result: 'Target result: approved users can use the agent within its defined data boundary while unauthorized access is blocked or surfaced for remediation.',
      limitations: ['Agent behavior depends on connectors, data permissions, and product licensing.', 'Do not include sensitive prompts or responses in public evidence.', 'Detection findings and blocking controls must be described separately.']
    },
    azure50005: {
      title: 'Continuous posture and drift detection.', category: 'SC-500 · Lab 500-05 · Cloud operations', status: 'Planned',
      summary: 'Use Defender for Cloud and Sentinel to assess compliance, detect risky changes, and create an auditable investigation path.',
      environment: 'Defender for Cloud · CSPM · Log Analytics · Microsoft Sentinel',
      notice: 'Planned lab. Defender plans, log ingestion, analytics, and retention can create Azure charges.',
      problem: 'Security teams need continuing visibility into configuration drift, compliance gaps, and suspicious cloud activity.',
      decision: 'Enable the minimum required posture and logging services, route relevant telemetry to Sentinel, and validate a controlled drift scenario from finding through investigation.',
      implementation: ['Review pricing and enable only the required Defender and logging plans.', 'Assess the initial security posture and select an applicable benchmark.', 'Connect the required logs to a scoped Log Analytics workspace.', 'Create or enable an analytics rule for the controlled scenario.', 'Simulate an authorized configuration change and document detection, triage, and remediation.'],
      tests: [['Compliant lab resources', 'Pass', 'Capture the benchmark or recommendation state.'], ['Controlled risky NSG change', 'Detect or alert', 'Record the finding after telemetry and analytics processing.'], ['Analyst investigation', 'Traceable', 'Connect the change, alert, activity record, and remediation.']],
      result: 'Target result: compliant resources are distinguishable from controlled drift, and the resulting evidence supports investigation and remediation.',
      limitations: ['Avoid promising an instant alert; ingestion and analytics introduce latency.', 'A Defender recommendation and a Sentinel incident are different evidence types.', 'Use only authorized simulations and remove risky settings immediately after testing.']
    },
    aws: {
      title: 'Federated access. Enforced boundaries.', category: 'Track 3 · AWS Security Specialty · SCS-C02', status: 'Planned validation',
      summary: 'Combine Entra ID federation, scoped permission sets, organization guardrails, and key-level authorization.',
      environment: 'Entra ID · IAM Identity Center · SCPs · KMS · Secrets Manager · CloudTrail · GuardDuty',
      notice: 'Track scope and proposed validation. No federation session, policy denial, or GuardDuty detection is presented as an observed result.',
      problem: 'Centralize multi-cloud login and prevent covered member-account administrators from disabling security logging or accessing unauthorized secrets.',
      decision: 'Federate Entra ID with IAM Identity Center through SAML and assign scoped permission sets. Apply tested SCP denies to the intended member accounts, combine secret permissions with KMS key policies, and enable GuardDuty for detection.',
      implementation: ['Configure SAML federation and the required user/group provisioning into IAM Identity Center.', 'Assign a scoped permission set and map it to the intended AWS account and users.', 'Test SCPs that deny disabling CloudTrail and restrict resource actions in unapproved regions; document exceptions for required global services.', 'Limit Secrets Manager access and KMS decrypt permissions to approved resources and principals.', 'Enable GuardDuty in the intended accounts and regions; document finding review and response.'],
      tests: [['Federated access to approved secret', 'Allow', 'Capture the assigned role, secret request outcome, and relevant audit event.'], ['Unapproved secret or KMS key', 'Deny', 'Test identity permissions and key-policy scope; retain the denial without secret values.'], ['Disable CloudTrail in covered member account', 'Deny', 'Test with the lab administrator role and preserve the SCP denial event.'], ['Deploy outside approved regions', 'Deny for covered actions', 'Capture the denied action and region, accounting for documented exceptions.'], ['GuardDuty detection workflow', 'Finding visible', 'Use a supported sample finding and label it simulated; verify the review path.']],
      result: 'Allowed and blocked scenarios are specified; execution evidence remains to be attached.',
      limitations: ['SCPs constrain permissions; they do not grant them. They do not restrict the management account or service-linked roles.', 'A member-account administrator cannot override an applicable SCP deny, but organization-level policy administration needs its own protection.', 'GuardDuty detects suspicious activity; enabling it alone does not block requests.', 'Secret access depends on the applicable identity, resource, and KMS policies together.'],
      references: [{label:'AWS: Service control policies and their scope',url:'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html'}]
    },
    cyberark: {
      title: 'Privileged sessions. Without shared passwords.', category: 'Track 4 · CyberArk · Privileged access', status: 'Planned validation',
      summary: 'Broker privileged access, rotate managed credentials, and retain session evidence with explicit Safe permissions.',
      environment: 'LAB-IT-ADMINS Safe · CyberArk Vault · CPM · PSM',
      notice: 'Track scope and proposed validation. Safe configuration, password rotation, session recordings, and denied access still need execution evidence.',
      problem: 'Stop sharing raw privileged passwords, automate credential rotation, and capture privileged sessions for audit review.',
      decision: 'Create LAB-IT-ADMINS with granular Safe permissions. Allow designated administrators to use brokered PSM connections without granting password retrieval. Give auditors only the required review rights, and verify effective permissions rather than relying on role names.',
      implementation: ['Create LAB-IT-ADMINS and document direct and group-derived Safe membership.', 'Define operator and auditor permissions separately, including Use Accounts and Retrieve Accounts.', 'Onboard lab target accounts for CPM-managed rotation and verify the relevant platform policy.', 'Route approved connections through PSM, enable recording, and define retention and recording-review permissions.', 'Test new-session access after membership revocation and document existing-session handling separately.'],
      tests: [['Authorized administrator / brokered PSM session', 'Allow', 'Capture successful connection and the corresponding recording reference.'], ['Administrator / show or copy password', 'Deny', 'Confirm Retrieve Accounts is not granted by any effective permission path.'], ['Auditor / initiate session or retrieve credential', 'Deny', 'Validate actual Safe permissions; the Auditor label alone does not enforce this.'], ['Revoked Safe member / new session', 'Deny', 'Remove all relevant access paths and capture a fresh connection attempt.'], ['CPM rotation', 'Successful managed rotation', 'Retain the rotation result and verify the target accepts the managed credential.'], ['Session recording / authorized reviewer', 'Available for review', 'Confirm recording creation and permitted audit access.']],
      result: 'The target Safe, technical controls, and test matrix are defined. Add configuration captures, CPM results, and PSM session evidence after execution.',
      limitations: ['Use Accounts and Retrieve Accounts are separate permissions; both must be reviewed across direct and group membership.', 'Removing Safe membership should be tested for new sessions. Do not assume it terminates an already running session.', 'Recording coverage depends on connection routing and policy; audit readiness requires inspecting the actual recordings.'],
      references: [{label:'AWS / CyberArk integration: Safe access permissions',url:'https://aws.amazon.com/blogs/apn/managing-aws-account-root-mfa-using-cyberark-privileged-access-manager/'}]
    },
    osquery: {
      title: 'Follow the endpoint evidence.', category: 'Security operations · osquery', status: 'Planned validation',
      summary: 'A structured hunt for suspicious execution, network activity, and persistence in a Linux lab.',
      environment: 'Linux · WEB-01 lab server · osquery SQL',
      notice: 'Investigation plan. No compromise finding or confirmed indicator is claimed. Actual query outputs and a validated timeline are pending.',
      problem: 'A simulated compromised web server requires a repeatable way to inspect processes, correlate network activity, and investigate persistence.',
      decision: 'Start with a clear hypothesis, collect endpoint facts, and connect findings across multiple data sources. Treat suspicious observations as leads until they are corroborated.',
      implementation: ['Record host context, collection time, and the investigation hypothesis.', 'Inspect running processes and compare executable paths, parentage, and command lines.', 'Correlate candidate processes with active network sockets.', 'Review applicable persistence locations and preserve sanitized query output for the timeline.'],
      tests: [['Process anomaly', 'Contextualized lead', 'Record process ID, executable path, parent, and collection time.'], ['Network correlation', 'Linked activity', 'Relate sockets and endpoints to the candidate process.'], ['Persistence check', 'Supported conclusion', 'Preserve relevant entries and explain their significance.'], ['Alternative explanation', 'False-positive review', 'Compare findings with expected application behavior.']],
      result: 'The original material identifies the hunt scenario. Query execution, findings, and containment decisions are not documented in the supplied portfolio.',
      limitations: ['A process snapshot may miss short-lived activity.', 'Table availability and collection privileges must be checked on the target.', 'Containment decisions require corroboration and authorization; this notebook documents a lab investigation plan.']
    }
  };
  const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  function safeUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const url = new URL(value, location.href);
      if (url.protocol === 'https:' || (url.origin === location.origin && /^(https?:|file:)$/.test(url.protocol))) return url.href;
    } catch (_) { /* Invalid destinations are omitted. */ }
    return null;
  }
  const menu = $('.menu-button');
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    $('#navigation').classList.toggle('open', open);
  });
  $('#navigation').addEventListener('click', (event) => {
    if (event.target.closest('a')) { menu.setAttribute('aria-expanded','false'); $('#navigation').classList.remove('open'); }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      menu.setAttribute('aria-expanded','false'); $('#navigation').classList.remove('open'); menu.focus();
    }
  });
  document.querySelectorAll('[data-decision]').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('[data-decision]').forEach((other) => { other.classList.toggle('active', other === button); other.setAttribute('aria-pressed', String(other === button)); });
    $('#decision-caption').replaceChildren();
    const number = document.createElement('span'); number.textContent = button.dataset.decision === 'allowed' ? '01' : '02';
    $('#decision-caption').append(number, button.dataset.decision === 'allowed' ? 'A scoped identity can access its own profile.' : 'Administrative changes sit outside this identity’s access boundary.');
  }));
  document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => {
    let count = 0;
    document.querySelectorAll('[data-filter]').forEach((other) => { other.classList.toggle('active',other === button); other.setAttribute('aria-pressed',String(other === button)); });
    document.querySelectorAll('[data-category]').forEach((card) => {
      const visible = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
      card.hidden = !visible; if (visible) count++;
      if (!visible) card.querySelectorAll('video').forEach(player => player.pause());
    });
    $('#result-count').textContent = `${count} project${count === 1 ? '' : 's'}`;
  }));
  const dialog = $('#case-dialog');
  let lastTrigger = null;
  let returnHash = '#work';
  const list = (items) => items.map((item) => `<li>${escape(item)}</li>`).join('');
  function openProject(id) {
    const project = projects[id]; if (!project) return;
    document.querySelectorAll('video').forEach(player => player.pause());
    const artifacts = (config.evidence?.[id] || []).filter((item) => item && safeUrl(item.url));
    const artifactMarkup = artifacts.length ? `<ul>${artifacts.map((item) => `<li><a href="${escape(safeUrl(item.url))}" target="_blank" rel="noopener noreferrer">${escape(item.label || 'View artifact')}</a></li>`).join('')}</ul>` : '<p>No original artifacts are attached yet. Written descriptions and planned tests are not substitutes for captured evidence.</p>';
    $('#case-content').innerHTML = `<div class="case-header"><p class="eyebrow">${escape(project.category)}</p><h2 id="case-title">${escape(project.title)}</h2><p>${escape(project.summary)}</p><div class="case-meta"><span>${escape(project.status)}</span><span>${escape(project.environment)}</span></div></div><p class="case-notice">${escape(project.notice)}</p><section class="case-section"><h3>01 / Business requirement</h3><p>${escape(project.problem)}</p></section><section class="case-section"><h3>02 / Technical decision</h3><p>${escape(project.decision)}</p></section><section class="case-section"><h3>03 / ${(id === 'lldap' || id === 'azure50003' || project.completed) ? 'Implementation notes' : 'Proposed implementation'}</h3><ol>${list(project.implementation)}</ol></section><section class="case-section"><h3>04 / Validation matrix</h3><div class="table-wrap"><table><caption class="sr-only">${escape(project.title)} validation matrix</caption><thead><tr><th scope="col">Test</th><th scope="col">Intended outcome</th><th scope="col">Evidence / status</th></tr></thead><tbody>${project.tests.map((row) => `<tr>${row.map((cell) => `<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section><section class="case-section"><h3>05 / Results & current status</h3><p>${escape(project.result)}</p></section><section class="case-section"><h3>06 / Limitations & next steps</h3><ul>${list(project.limitations)}</ul></section><section class="case-section"><h3>Artifact links</h3>${artifactMarkup}</section><div class="case-footer">${project.download ? `<a class="button primary" href="${escape(project.download)}" download>Download written lab notes ↓</a>` : ''}<button class="button subtle" id="copy-case">Copy case-study link ↗</button><span id="copy-status" role="status"></span></div>`;
    if (project.video) {
      const section = document.createElement('section'); section.className = 'case-section case-walkthrough';
      const heading = document.createElement('h3'); heading.textContent = 'Watch the lab walkthrough';
      const player = document.createElement('video'); player.controls = true; player.playsInline = true; player.preload = 'metadata';
      player.src = project.video; player.setAttribute('aria-label',project.title + ' walkthrough');
      if (project.poster) player.poster = project.poster;
      if (project.captions) { const track = document.createElement('track'); track.kind = 'captions'; track.label = 'English'; track.srclang = 'en'; track.src = project.captions; player.append(track); }
      const play = document.createElement('button'); play.type = 'button'; play.className = 'button primary'; play.textContent = '▶ Play lab walkthrough';
      play.addEventListener('click',async () => {try {await player.play();} catch (_) {play.textContent = 'Try playing again';}});
      player.addEventListener('play',() => {play.hidden = true; const intro = document.querySelector('#introduction video'); if (intro) intro.pause();});
      player.addEventListener('ended',() => {play.hidden = false; play.textContent = '↻ Replay lab walkthrough';});
      const download = document.createElement('a'); download.href = project.video; download.download = ''; download.textContent = 'Download walkthrough MP4 ↓';
      const actions = document.createElement('div'); actions.className = 'case-video-actions'; actions.append(play,download);
      section.append(heading,player,actions); document.querySelector('.case-header').after(section);
    }
    if (project.references?.length) {
      const section = document.createElement('section'); section.className = 'case-section';
      const heading = document.createElement('h3'); heading.textContent = 'Technical references'; section.append(heading);
      const links = document.createElement('ul');
      for (const reference of project.references) {
        const item = document.createElement('li'); const link = document.createElement('a');
        link.href = reference.url; link.textContent = reference.label; link.target = '_blank'; link.rel = 'noopener noreferrer';
        item.append(link); links.append(item);
      }
      section.append(links); document.querySelector('.case-footer').before(section);
    }
    $('#copy-case').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(location.href); $('#copy-status').textContent = 'Link copied.'; }
      catch (_) { $('#copy-status').textContent = 'Copy the page address from your browser to share this case study.'; }
    });
    if (!dialog.open) { dialog.showModal(); document.body.classList.add('modal-open'); }
    dialog.scrollTop = 0;
  }
  document.querySelectorAll('[data-project]').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault(); lastTrigger = link; returnHash = location.hash.startsWith('#project/') ? '#work' : (location.hash || '#work');
    history.pushState({project:link.dataset.project}, '', link.getAttribute('href'));
    openProject(link.dataset.project);
  }));
  const restorePage = () => {
    dialog.querySelectorAll('video').forEach(player => player.pause());
    document.body.classList.remove('modal-open');
    if (location.hash.startsWith('#project/')) history.replaceState(null,'',returnHash);
    if (lastTrigger && !lastTrigger.closest('[hidden]')) lastTrigger.focus({preventScroll:true});
  };
  $('#close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close',restorePage);
  dialog.addEventListener('click', (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  function route() {
    const match = location.hash.match(/^#project\/(\w+)$/);
    if (match && projects[match[1]]) openProject(match[1]); else if (dialog.open) dialog.close();
  }
  window.addEventListener('hashchange',route); window.addEventListener('popstate',route); route();
  $('#year').textContent = new Date().getFullYear();
  const contact = $('#contact-actions'); let hasContact = false;
  function addLink(label, href, primary = false) {
    const anchor = document.createElement('a'); anchor.textContent = label; anchor.href = href; anchor.className = `button ${primary ? 'primary' : 'subtle'}`;
    if (/^https:/.test(href)) {anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';}
    contact.append(anchor);
  }
  if (typeof config.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email)) {addLink('Email Nehemia ↗',`mailto:${encodeURIComponent(config.email)}`,true); hasContact = true;}
  for (const [key,label] of [['linkedin','LinkedIn ↗'],['github','GitHub ↗']]) {
    const href = safeUrl(config[key]); if (href) {addLink(label,href); hasContact = true;}
  }
  if (hasContact) $('#contact-pending').hidden = true;
  const resume = safeUrl(config.resume);
  if (resume) document.querySelectorAll('.resume-link').forEach((link) => {link.href = resume; link.hidden = false; link.setAttribute('download','');});
  const inlineLab = $('#lab-card-player');
  const labPlay = $('#play-lab-card');
  if (inlineLab && labPlay) {
    const showFirstFrame = () => { if (inlineLab.currentTime === 0 && inlineLab.paused && inlineLab.duration > 0.25) inlineLab.currentTime = 0.25; };
    inlineLab.addEventListener('loadedmetadata',showFirstFrame,{once:true});
    if (inlineLab.readyState >= 1) showFirstFrame();
    labPlay.addEventListener('click',async () => {
      try { if (inlineLab.ended) inlineLab.currentTime = 0; if (inlineLab.paused) await inlineLab.play(); else inlineLab.pause(); }
      catch (_) {labPlay.textContent = 'Try playing the video again';}
    });
    inlineLab.addEventListener('play',() => {labPlay.textContent = 'Ⅱ Pause Lab 1 video';});
    inlineLab.addEventListener('pause',() => {labPlay.textContent = inlineLab.ended ? '↻ Replay Lab 1 video' : '▶ Watch my Lab 1 video';});
  }
  document.addEventListener('play',event => {
    if (event.target.tagName === 'VIDEO') document.querySelectorAll('video').forEach(player => {if (player !== event.target) player.pause();});
  },true);
  const deck = $('#sc300-deck');
  if (deck) {
    const openButton = deck.querySelector('.deck-expand');
    const stage = deck.querySelector('.deck-stage');
    const image = deck.querySelector('figure img');
    const title = deck.querySelector('.deck-title');
    const count = deck.querySelector('.deck-count');
    const thumbnails = deck.querySelector('.deck-thumbnails');
    const slideFiles = ["000-opening","001-lab-01-title","002-lab-01-01","003-lab-01-02","004-lab-02-title","005-lab-02-01","006-lab-02-02","007-lab-03-title","008-lab-03-01","009-lab-03-02","010-lab-04-title","011-lab-04-01","012-lab-05-title","013-lab-05-01","014-lab-05-02","015-lab-05-03","016-lab-05-04","017-lab-06-title","018-lab-06-01","019-lab-06-02","020-lab-06-03","021-lab-06-04","022-lab-07-title","023-lab-07-01","024-lab-07-02","025-lab-07-03","026-lab-07-04","027-lab-08-title","028-lab-08-01","029-lab-08-02","032-closing"];
    let slides = slideFiles.map((name, index) => ({src:`assets/sc300-slides/${name}.jpg`, title:name.split('-',2).slice(1).join(' ').replace(/\b\w/g,letter => letter.toUpperCase()), number:index + 1}));
    let current = 0;
    const showSlide = (index) => {
      if (!slides.length) return;
      current = (index + slides.length) % slides.length;
      const slide = slides[current];
      image.src = slide.src;
      image.alt = `${slide.title} — slide ${current + 1} of ${slides.length}`;
      title.textContent = slide.title;
      count.textContent = `${current + 1} / ${slides.length}`;
      thumbnails.querySelectorAll('button').forEach((button, i) => {
        button.classList.toggle('active', i === current);
        button.setAttribute('aria-current', i === current ? 'true' : 'false');
      });
      thumbnails.querySelector(`[data-slide="${current}"]`)?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
    };
    const loadSlides = async () => {
      if (thumbnails.children.length) return;
      slides.forEach((slide, index) => {
        const button = document.createElement('button');
        button.type = 'button'; button.dataset.slide = index;
        button.setAttribute('aria-label', `Open slide ${index + 1}: ${slide.title}`);
        const thumb = document.createElement('img'); thumb.src = slide.src; thumb.alt = ''; thumb.loading = 'lazy';
        const number = document.createElement('span'); number.textContent = String(index + 1).padStart(2,'0');
        button.append(thumb,number); button.addEventListener('click',() => showSlide(index)); thumbnails.append(button);
      });
      showSlide(0);
    };
    openButton.addEventListener('click', async () => {
      const opening = stage.hidden;
      stage.hidden = !opening; openButton.setAttribute('aria-expanded',String(opening));
      openButton.textContent = opening ? 'Close presentation ×' : 'Open presentation ↗';
      if (opening) { try { await loadSlides(); } catch (_) { title.textContent = 'Slides could not load.'; } }
    });
    deck.querySelector('.deck-prev').addEventListener('click',() => showSlide(current - 1));
    deck.querySelector('.deck-next').addEventListener('click',() => showSlide(current + 1));
  }
  const iamCopy = {
    identity: {number:'01', status:'REQUEST', title:'Identity establishes the subject.', body:'The access request starts with a person, workload, or agent represented by a unique identity.'},
    authentication: {number:'02', status:'VERIFIED', title:'Authentication proves the identity claim.', body:'Microsoft Entra ID verifies the credentials and requires a trusted second factor before the request can continue.'},
    policy: {number:'03', status:'EVALUATE', title:'Policy evaluates the request context.', body:'Conditional Access checks the user, device, sign-in risk, location, and target resource against the organization’s rules.'},
    role: {number:'04', status:'SCOPED', title:'Authorization applies least privilege.', body:'RBAC grants only the actions assigned to the user’s role and keeps administrative permissions outside the boundary.'},
    resource: {number:'05', status:'ALLOW', title:'The resource enforces the decision.', body:'Approved profile access succeeds, while an administrative change is denied because it exceeds the assigned scope.'},
    audit: {number:'06', status:'LOGGED', title:'Audit logs preserve the evidence.', body:'The final decision, identity, application, and policy result are recorded for monitoring, investigation, and access reviews.'}
  };
  const iamScene = $('#iam-scene');
  const iamExplainer = $('#iam-explainer');
  const iamCore = iamScene?.querySelector('.iam-core strong');
  const selectIamStep = (step) => {
    const copy = iamCopy[step]; if (!copy || !iamScene || !iamExplainer) return;
    document.querySelectorAll('[data-iam-step]').forEach(control => {
      const selected = control.dataset.iamStep === step;
      control.classList.toggle('active',selected);
      control.setAttribute('aria-pressed',String(selected));
    });
    iamScene.dataset.activeStep = step;
    iamExplainer.querySelector(':scope > span').textContent = copy.number;
    iamExplainer.querySelector('strong').textContent = copy.title;
    iamExplainer.querySelector('p').textContent = copy.body;
    if (iamCore) iamCore.textContent = copy.status;
  };
  document.querySelectorAll('[data-iam-step]').forEach(control => control.addEventListener('click',() => selectIamStep(control.dataset.iamStep)));
  const rotateIam = $('#iam-rotate');
  rotateIam?.addEventListener('click',() => {
    const rotating = !iamScene.classList.contains('rotating');
    iamScene.classList.toggle('rotating',rotating);
    rotateIam.setAttribute('aria-pressed',String(rotating));
    rotateIam.textContent = rotating ? 'Pause rotation' : 'Rotate model';
  });
  const video = $('#introduction video');
  function videoError() {
    if ($('#video-error')) return;
    const message = document.createElement('p'); message.id = 'video-error'; message.textContent = 'The video could not load. You can try the download link below.'; $('.video-description').prepend(message);
  }
  video.addEventListener('error',videoError); $('#introduction video source').addEventListener('error',videoError);
})();


