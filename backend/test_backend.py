from fastapi.testclient import TestClient
from main import app
import os

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    print("ROOT ENDPOINT: OK")
    print("Response:", response.json())

def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    print("HEALTH ENDPOINT: OK")
    print("Response:", response.json())
    return response.json()

if __name__ == "__main__":
    print("-" * 20)
    print("Starting Backend Self-Test")
    print("-" * 20)
    try:
        test_read_root()
        health_data = test_health()
        
        if not health_data.get("gemini_connected"):
            print("\nWARNING: Gemini API is NOT configured yet.")
            print("Please update backend/.env with your Google API Key.")
        else:
            print("\nSUCCESS: Gemini API is configured.")
            
    except Exception as e:
        print("\nTEST FAILED:", e)
    print("-" * 20)
