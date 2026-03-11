
import urllib.request
import json
import sys

token = "YOUR_GITHUB_TOKEN_HERE"
url = "https://api.github.com/user/repos"
data = json.dumps({"name": "detailing-hub-v2", "private": False}).encode("utf-8")

req = urllib.request.Request(url, data=data, method="POST")
req.add_header("Authorization", f"token {token}")
req.add_header("Content-Type", "application/json")

try:
    with urllib.request.urlopen(req) as response:
        print(response.read().decode("utf-8"))
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
