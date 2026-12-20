import subprocess

import os

project = os.environ["GOOGLE_CLOUD_PROJECT"]
secret = "lab-test-secret"

accounts = {
    "lab-secret-reader": "ALLOWED",
    "lab-secret-denied": "DENIED"
}

passed = 0

print("=== GCP SECURITY LAB 01 ===")
print("Testing least privilege")
print()

for account, expected in accounts.items():

    email = f"{account}@{project}.iam.gserviceaccount.com"

    result = subprocess.run(
        [
            "gcloud", "secrets", "versions", "access",
            "latest",
            f"--project={project}",
            f"--secret={secret}",
            f"--impersonate-service-account={email}"
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
        text=True
    )

    error = result.stderr

    if result.returncode == 0:
        actual = "ALLOWED"
    elif (
        "PERMISSION_DENIED" in error
        and "Permission 'secretmanager.versions.access' denied" in error
    ):
        actual = "DENIED"
    else:
        actual = "ERROR"

    print(f"Account: {account}")
    print(f"Expected: {expected}")
    print(f"Actual: {actual}")

    if actual == expected:
        print("Result: PASS")
        passed += 1
    else:
        print("Result: FAIL")

    print()

print(f"Security tests passed: {passed}/2")

if passed == 2:
    print("LEAST PRIVILEGE VERIFIED")
else:
    print("INVESTIGATION REQUIRED")
