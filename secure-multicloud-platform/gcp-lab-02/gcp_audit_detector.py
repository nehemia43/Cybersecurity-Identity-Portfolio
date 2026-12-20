"""Review a fixed window of Secret Manager Data Access logs in the active project."""
import json
import subprocess

query = '''
protoPayload.serviceName="secretmanager.googleapis.com"
protoPayload.methodName="google.cloud.secretmanager.v1.SecretManagerService.AccessSecretVersion"
protoPayload.resourceName:"/secrets/lab-test-secret/versions/"
timestamp >= "2026-12-20T04:00:00Z"
timestamp < "2026-12-20T04:06:00Z"
'''


def classify(payload):
    code = payload.get("status", {}).get("code", 0)
    if code == 7:
        return "denied"
    if code == 0 and any(
        p.get("permission") == "secretmanager.versions.access"
        and p.get("granted") is True
        for p in payload.get("authorizationInfo", [])
    ):
        return "allowed"
    return "review"


def report(logs):
    print("=== GCP SECURITY LAB 02 ===")
    print("Secret Manager Access Detection\n")
    labels = {"allowed": "[INFO] ACCESS ALLOWED",
              "denied": "[ALERT] ACCESS DENIED",
              "review": "[REVIEW] Unexpected result"}
    counts = dict.fromkeys(labels, 0)
    for entry in logs:
        payload = entry.get("protoPayload", {})
        identity = payload.get("authenticationInfo", {})
        account = identity.get("principalEmail", "Unknown").split("@")[0]
        outcome = classify(payload)
        counts[outcome] += 1
        print("Timestamp:", entry.get("timestamp", "Unknown"))
        print("Account:", account)
        print("Target: lab-test-secret")
        print(labels[outcome])
        print("-" * 40)

    print("=== SECURITY REPORT ===")
    print("Total events:", len(logs))
    print("Successful access:", counts["allowed"])
    print("Denied access:", counts["denied"])
    print("Needs review:", counts["review"])
    if counts["denied"]:
        print("SECURITY ALERT: Denied access detected")
    if not logs:
        print("No matching logs found. Check the time range.")


if __name__ == "__main__":
    result = subprocess.run(
        ["gcloud", "logging", "read", query, "--format=json", "--order=asc"],
        capture_output=True, text=True, check=True
    )
    report(json.loads(result.stdout))
