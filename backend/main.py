from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import os
import google.generativeai as genai
import base64
import io
from PIL import Image
from typing import Optional
from fastapi import WebSocket, WebSocketDisconnect
from council.orchestrator import orchestrator
from council.streamer import stream_manager

# Ortam değişkenlerini yükle (.env)
load_dotenv()

app = FastAPI(title="Some@OS Brain API")

# CORS Ayarları (Frontend'den gelen isteklere izin ver)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Geliştirme için tümüne izin ver, prod'da kısıtla
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API Anahtarı kontrolü
api_key = os.getenv("GOOGLE_API_KEY")
if api_key and api_key != "YOUR_API_KEY_HERE":
    genai.configure(api_key=api_key)
    gemini_configured = True
    # Model objesini bir kez oluştur (Chat Session mantığı eklenebilir)
    model = genai.GenerativeModel('gemini-2.0-flash')
else:
    gemini_configured = False
    model = None

class ChatRequest(BaseModel):
    message: str
    image: Optional[str] = None

@app.get("/")
def read_root():
    return {"status": "operational", "system": "Some@OS Brain Node"}

@app.get("/api/health")
def health_check():
    """Sistemin genel sağlık durumunu kontrol eder."""
    return {
        "server": "running",
        "gemini_connected": gemini_configured
    }

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    """Frontend'den gelen mesajı Gemini'ye iletir."""
    if not gemini_configured:
        raise HTTPException(status_code=503, detail="Gemini API anahtarı yapılandırılmamış.")
    
    try:
        content = [request.message]
        
        # Eğer resim geldiyse, işle
        if request.image:
            try:
                # "data:image/png;base64,....." formatını temizle
                if "base64," in request.image:
                    base64_data = request.image.split("base64,")[1]
                else:
                    base64_data = request.image
                
                image_bytes = base64.b64decode(base64_data)
                image = Image.open(io.BytesIO(image_bytes))
                content.append(image)
            except Exception as img_err:
                print(f"Resim işleme hatası: {img_err}")
                # Resim hatası olsa bile metinle devam etmeye çalışabiliriz veya hata dönebiliriz.
                # Şimdilik devam edelim ama bilgi verelim.
                content[0] += f" (NOT: Resim işlenirken hata oluştu: {img_err})"

        response = model.generate_content(content)
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class CrewRequest(BaseModel):
    goal: str

@app.post("/api/crew/run")
async def run_crew_endpoint(request: CrewRequest):
    """CrewAI ajanlarını tetikler."""
    from agents import run_crew
    try:
        # Not: Bu işlem uzun sürer (Blocking). Production'da BackgroundTasks kullanılmalı.
        result = run_crew(request.goal)
        return {"result": str(result)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# --- THE COUNCIL ENDPOINTS ---

@app.post("/api/council/leader/chat")
async def chat_leader(request: ChatRequest):
    """Lider (Oracle) ile konusma."""
    try:
        result = await orchestrator.chat_with_leader(request.message)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/council/agent/{agent_id}/chat")
async def chat_agent(agent_id: str, request: ChatRequest):
    """Belirli bir ajanla birebir konusma."""
    try:
        result = await orchestrator.chat_with_agent(agent_id, request.message)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.websocket("/api/council/ws")
async def websocket_endpoint(websocket: WebSocket):
    await stream_manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
    except WebSocketDisconnect:
        stream_manager.disconnect(websocket)

@app.get("/api/debug/visual/{agent_id}")
async def debug_visual(agent_id: str):
    """Manuel olarak bir ajanin isigini yakar."""
    await orchestrator.trigger_visuals(agent_id, [agent_id])
    return {"status": "triggered", "agent": agent_id}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
