# 🛡️ Enterprise Identity & Access Management (IAM) Architecture Portfolio

Welcome to my master portfolio. This repository serves as a technical proof-of-concept for enterprise-grade Identity Security, showcasing **50 hands-on labs** and **10 GRC-focused projects** across the three core pillars: **IGA, AM, and PAM**.

**[GCP Lab 04 · Keyless GitHub Actions](secure-multicloud-platform/gcp-lab-04/)** · The same workflow read a test secret on main and was blocked during authentication on a second branch. [Compare the runs](https://nehemia43.github.io/Cybersecurity-Identity-Portfolio/architecture.html#gcp-lab-04)

**[GCP Lab 03 | Secret Manager email alerts](secure-multicloud-platform/gcp-lab-03/)** | Monitoring opened a warning about 30 seconds after a denied read. [View the incident](https://nehemia43.github.io/Cybersecurity-Identity-Portfolio/architecture.html#gcp-lab-03)

**[GCP Lab 02 | Secret Manager audit investigation](secure-multicloud-platform/gcp-lab-02/)** | Python flagged one expected denial across two reads. [View the investigation](https://nehemia43.github.io/Cybersecurity-Identity-Portfolio/architecture.html#gcp-lab-02)

**[GCP Lab 01 · Secret Manager access tests](secure-multicloud-platform/gcp-lab-01/)** · Python verified the expected allow and deny results for two service accounts. [View portfolio](https://nehemia43.github.io/Cybersecurity-Identity-Portfolio/)

## 🎯 Executive Objective
To architect scalable, automated, and AI-enhanced identity solutions that enforce **Zero Trust** principles, mitigate **HIPAA/SOX** compliance risks, and ensure seamless **Identity Lifecycle Management** in high-velocity enterprise environments.

---

## 🗂️ Portfolio Architecture

### 📁 [06-Lifecycle-Governance-Automation (AI-Enhanced)](./06-Lifecycle-Governance-Automation)
**Focus:** Healthcare JML (Joiner/Mover/Leaver), **AI Risk Scoring**, Automated Offboarding.
* **Business Value:** Architected a **"Zero-Touch" Deprovisioning Framework** to address HIPAA/NIST compliance for immediate access revocation.
* **Technical Execution:** Developed a Python-driven lifecycle engine that synchronizes HR authoritative sources with **Microsoft Entra ID**.
* **Innovation:** Integrated an **AI-driven Governance Layer** to identify "Toxic Access Combinations" and Separation of Duty (SoD) violations during termination events.

### 📁 [05-Identity-System-Administration](./05-Identity-System-Administration)
**Focus:** Domain Migrations, Microsoft Graph API, Identity Mapping.
* **Business Value:** Engineered a **Domain Migration Impact Analyzer** to facilitate zero-downtime enterprise transitions.
* **Technical Execution:** Automated the discovery of high-risk SAML application dependencies and mapped mutable UPNs to immutable Object IDs for 10,000+ identities.

### 📁 [03-PAM-Privileged-Access](./03-PAM-Privileged-Access)
**Focus:** CyberArk (NuSil), Privileged Session Manager (PSM), Credential Hygiene.
* **Business Value:** Secured privileged "Administrative Access" through automated vaulting and isolated session proxying.
* **Technical Execution:** Automated 45-day credential rotation and implemented Auto-Discovery via LDAP to secure "Shadow Admin" accounts in ITAR-regulated environments.

### 📁 [01-IGA-Identity-Governance](./01-IGA-Identity-Governance)
**Focus:** SailPoint, Role Mining, Birthright Provisioning.
* **Technical Execution:** Engineered automated Joiner/Mover/Leaver (JML) workflows and ABAC policies to ensure **Least Privilege** from Day 1.

---

## 🛠️ Technology Stack
* **IAM Platforms:** CyberArk, SailPoint, Okta, Microsoft Entra ID (Azure AD), Active Directory.
* **Automation & AI:** Python (Graph API), PowerShell, RESTful APIs, AI-Pattern Matching.
* **Frameworks:** NIST 800-53 (AC-2/AC-6), HIPAA, SOX, ITIL® 4, Zero Trust (NIST 800-207).

## 📜 Certifications & Education
* **Okta Certified Professional** (Administrator & Developer)
* **Microsoft Certified:** Identity and Access Administrator Associate (**SC-300**)
* **B.S. Cybersecurity and Information Assurance** - Western Governors University (WGU)
* **CompTIA:** Security+, Network+, PenTest+, Project+, CySA+

## 📫 Contact & Links
* **LinkedIn:** [www.linkedin.com/in/nshury-cyber](https://www.linkedin.com/in/nshury-cyber)
* **Email:** nshury22@gmail.com

## Secure Multi-Cloud Business Platform (in progress)

A new enterprise-style Azure/GCP lab program connects five architecture case studies. Existing Azure component tests support the design; the GCP Secret Manager test also passed. Application integration, detection and Terraform remain planned.

- [Architecture overview and five chapters](secure-multicloud-platform/README.md)
- [Validation register and limitations](secure-multicloud-platform/validation-register.md)
- [Live portfolio architecture](https://nehemia43.github.io/Cybersecurity-Identity-Portfolio/architecture.html)
