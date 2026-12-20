# Lab 500-01 — What to say in the video

Record the opening on camera, then continue in your own voice over the lab evidence. These timestamps follow the existing MP4; pause or extend each scene to fit your delivery. The MP4 currently uses generic computer narration. Functional testing is complete; full cleanup and a separate public-network denial test remain pending.

## 0:00 — Secrets without stored passwords

Hi, I'm Nehemia Shury. This lab answers a simple question: how can an application read a secret without keeping a password in its code? I used Azure Key Vault, managed identity, and a private endpoint. Then I tested access before and after changing permissions. Let's jump into the lab.

## 0:21 — Two boundaries: network and identity

Here's the setup. My virtual machine is in North Central US, and the Key Vault is in West US. The private endpoint provides the connection, and private DNS points the VM to it. The VM also needs permission to read the secret. I'm checking both the network path and the identity.

## 0:42 — Private DNS verified inside the VM

First, I checked DNS from inside the virtual machine. You can see the VM's hostname and the vault resolving to the private endpoint. My earlier Cloud Shell lookup returned public addresses, so I repeated the check on the actual workload. This confirms the VM is resolving the vault correctly.

## 1:03 — Read access scoped to the vault

Next, I enabled the VM's system-assigned managed identity and assigned Key Vault Secrets User at the vault scope. I temporarily used Secrets Officer to create a disposable test secret, then removed that role. The VM was left with read access for the retrieval test, and the script kept tokens and secret values out of the output.

## 1:25 — ALLOW: authorized retrieval

Here's the first access test. The script uses the VM's managed identity to request a token and retrieve the test secret. The response is HTTP 200, and the output says SUCCESS. That confirms the read worked. I show only the outcome, keeping the secret value and token out of the recording.

## 1:46 — DENY: read role removed

Now I test what happens when permission is removed. I deleted the VM's Secrets User assignment and ran the same request again. This time, it returned HTTP 403, Forbidden. I kept the workload and request the same, so this comparison shows the effect of removing access. The captured response shows the top-level error, without the detailed inner error code.

## 2:10 — RESTORE: access works again

After restoring Secrets User, I repeated the request once more. It returned HTTP 200 and SUCCESS again. Now I have three results: access allowed, access denied after removing the role, and access restored after adding it back. This shows the access control working beyond the role assignment displayed in the portal.

## 2:31 — Compute deallocated after testing

Once testing was finished, I stopped and deallocated the virtual machine. You can see that status here. This stops its compute usage, but the disks, public IP, private endpoints, DNS zones, and Key Vault remain deployed and can still incur charges. Full cleanup is pending, and I haven't completed a separate test of denial over the public network.

## 2:57 — The result: controlled secret access

This lab shows a workload reading a secret through private connectivity using managed identity. More importantly, I verified what happens when access is removed and restored. My takeaway is to test the access boundary, not just deploy the resources. Next, I'll apply the same approach to private Azure data services. Thanks for watching.
