import urllib.request
import json
import time

print("Waiting for server...")
time.sleep(5) # Give server time to boot

try:
    req = urllib.request.Request("http://127.0.0.1:8000/test-gemini", headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        result = response.read().decode('utf-8')
        print(f"Server Response: {result}")
except Exception as e:
    print(f"Connection Failed: {e}")
