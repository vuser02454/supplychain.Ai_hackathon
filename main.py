import uvicorn
from backend.main import app

if __name__ == "__main__":
    print("=" * 60)
    print("[+] SupplyChain.AI - Enterprise Platform Server")
    print("[*] Web Application: http://localhost:8000")
    print("[*] API Documentation: http://localhost:8000/docs")
    print("=" * 60)
    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)
