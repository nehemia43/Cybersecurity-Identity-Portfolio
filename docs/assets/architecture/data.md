# Application & data protection

Status: In progress.

## Requirement
Protect document and reporting data with private service access and explicit read-versus-write permissions.

## Design decision
Combine private DNS and endpoints with service permissions; network reachability alone does not authorize a data operation.

## Current evidence
Private Blob read: HTTP 200; write denied: 403. SQL managed-identity SELECT passed; INSERT denied: error 229. SQL explicitly rejected public-network access.

## Private Azure SQL report reader

On December 15, 2026, I ran a Python report reader on an Azure VM. Its managed identity read one test row through a private endpoint. Azure SQL reported SELECT permission on the table and no INSERT, UPDATE or DELETE permission.

I matched the VM DNS result to the private endpoint address, checked TCP port 1433 and used pyodbc with ODBC Driver 18, encryption and certificate validation. After installing the missing Python module, I retried a temporary database availability error (40613). SELECT 1 succeeded. A parameterized query returned row ID 1 and kept the note text out of the output.

I checked effective table permissions with HAS_PERMS_BY_NAME. This check changed no data. The earlier SC-500-02 INSERT attempt returned SQL error 229.

## Next implementation
Next, test user authorization in the reporting application and verify recovery with a controlled restore. GCP implementation is planned.

## Acceptance test
The application reads approved data privately; disallowed changes fail. Test transport, network, identity, and permissions separately.

## Interview discussion
Explain the requirement, trust boundary, alternatives, rejected option, expected failure, observed evidence, limitations, cost and rollback. Separate work already tested from proposed improvements.
