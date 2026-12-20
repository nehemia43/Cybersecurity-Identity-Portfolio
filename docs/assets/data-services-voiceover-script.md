# Lab 500-02 — What to say in the video

This is a silent evidence walkthrough for your own narration. Record the opening on camera, then speak over the evidence. Timestamps follow the MP4; your talking-head recording can replace the opening card. Original account identifiers have been cropped out of public frames. Full resource cleanup remains pending.

## 0:00 — Private data. Scoped access.

Hi, I'm Nehemia Shury. In this lab, I protected Azure Blob Storage and an Azure SQL database using private endpoints, managed identity, and narrow permissions. I tested successful reads, blocked writes, secure transport, and requests from outside the private network. I'll show you what worked, one identity-mapping issue I corrected, and the evidence behind the results. Let's jump into the lab.

## 0:31 — One workload. Two private data services.

The virtual machine and Blob Storage are in North Central US. The SQL database is in West US because my subscription couldn't create a SQL server in North Central US. Both services have private endpoints in the VM's network. Private DNS selects those endpoints, while each service applies its own permissions.

## 0:57 — Blob Storage: private DNS verified

First, I verified the Blob hostname from inside the virtual machine. It resolves to the private endpoint. I used the normal storage hostname rather than hard-coding the endpoint address. This confirms name resolution for the workload, before I test whether its identity can actually read data.

## 1:21 — Blob Storage: read allowed, write denied

I created a disposable file using temporary Contributor access, then reduced the VM to Storage Blob Data Reader at the container scope. The private read returned HTTP two hundred, and the content check passed. Uploading a new file returned four hundred three with Authorization Permission Mismatch, confirming the read-only boundary.

## 1:47 — Blob Storage: HTTPS required

Next, I tested insecure HTTP from the VM without sending credentials. Storage rejected the request with HTTP four hundred and Account Requires HTTPS. That specific error identifies the transport requirement. I kept this separate from the denied upload, which failed because of permissions.

## 2:09 — Blob Storage: outside-network request rejected

From Cloud Shell, the storage hostname resolved to a public address. I temporarily gave my user read permission, and the authenticated request was rejected. Azure CLI flagged possible network rules, and the direct request returned Authorization Failure. These results are consistent with public access being disabled; that error alone does not identify the cause conclusively.

## 2:37 — SQL: private DNS and connectivity verified

For SQL, I disabled public network access and approved the private endpoint. Inside the VM, the server hostname resolved to the SQL endpoint, and a connection to port fourteen thirty-three succeeded. This verifies the network path. It does not by itself prove SQL login or table permissions.

## 3:01 — SQL: a denied login led to a mapping fix

The initial managed-identity login failed. I then provisioned a database user, but the login still failed because the setup used the identity's object ID. For this user-creation method, a managed identity needs its client ID. I corrected the mapping and kept the permission grant limited to SELECT on one demonstration table.

## 3:27 — SQL: read succeeds, INSERT is denied

After the repair, the VM logged in as its own database user and read the demonstration row successfully. An INSERT was rejected with SQL error two hundred twenty-nine. The connection required encryption and certificate validation. The output records the outcomes without displaying access tokens or table contents.

## 3:51 — SQL: public-network access explicitly denied

Finally, I connected from Cloud Shell using the SQL client and Microsoft Entra authentication. SQL explicitly rejected the connection because Deny Public Network Access was set to Yes. This is direct evidence of the network restriction, separate from the earlier login failure and the table-level INSERT denial.

## 4:15 — Testing finished. Compute deallocated.

After testing, I removed the temporary Storage permissions and deallocated the VM. The VM retains container read access, and its SQL user has SELECT on the demonstration table. Other resources remain deployed and can incur charges. SQL has a one-hour auto-pause setting, but this screenshot only confirms the VM's stopped status.

## 4:41 — Prove each boundary separately.

This lab demonstrates private connectivity and narrow data access across Blob Storage and SQL. My takeaway is to separate network, identity, permission, and transport tests. A successful connection is only part of the story. The strongest evidence explains both what the workload can do and what it is prevented from doing. Thanks for watching.
