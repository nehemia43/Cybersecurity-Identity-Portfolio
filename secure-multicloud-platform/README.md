# Secure Multi-Cloud Business Platform

Enterprise-style lab architecture by Nehemia F. Shury. This is a fictional internal document/reporting platform using disposable data, not a production deployment.

Status: integrated platform in progress. Existing Azure identity and private-data lab components have recorded tests. The GCP Secret Manager test passed both checks. Python detected the expected denied read. Cloud Monitoring sent an email for a fresh denial. Application integration and Terraform remain planned. Google Cloud Professional Cloud Security Engineer is a study track, not an earned certification.

[GCP Lab 04 · GitHub Actions and Workload Identity Federation](gcp-lab-04/) — One authorized read and one rejected token exchange

[GCP Lab 03 | Automated email alerts](gcp-lab-03/) - Warning received, investigated and closed

[GCP Lab 02 | Audit logging and Python detection](gcp-lab-02/) - One allowed read and one expected denial

[GCP Lab 01 · Secret Manager and Python](gcp-lab-01/) · 2/2 checks passed

## Shared design
Employee identity → application authorization → workload identity → private data services → audit and detection. Administrators use a separate Bastion/JIT path. Reviewed infrastructure delivery defines the environment. Azure is the first implementation; GCP will implement selected matching requirements without assuming identical services or requiring a cross-cloud tunnel.

- [Cloud foundations & governance](foundations.md) — Design only
- [Identity & privileged access](identity.md) — In progress
- [Application & data protection](data.md) — In progress
- [Detection & incident response](detection.md) — Design only
- [Secure delivery & operations](delivery.md) — Design only

Existing portfolio repository: https://github.com/nehemia43/Cybersecurity-Identity-Portfolio
