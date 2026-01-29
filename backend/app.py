import os
from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv()

app = FastAPI(title="Some@OS Brain API", version="1.0.0")

# CORS Configuration - Allow connection from Electron/React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the Electron app's source
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"status": "online", "system": "Some@OS Brain", "message": "Neural Link Established"}

@app.get("/test-gemini")
async def test_gemini():
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        return {"status": "error", "message": "GOOGLE_API_KEY not found in .env"}
    
    try:
        genai.configure(api_key=api_key)
        
        # Dynamically find a valid model
        available_models = [m.name for m in genai.list_models() if 'generateContent' in m.supported_generation_methods]
        target_model = "models/gemini-1.5-flash" # Default fallback
        
        # Prefer 1.5 Pro, then 1.5 Flash, then 'gemini-pro'
        simpler_names = [m.replace("models/", "") for m in available_models]
        
        # Simple preference logic
        for m in available_models:
            if "gemini-1.5-pro" in m:
                target_model = m
                break
        else:
             for m in available_models:
                if "gemini-1.5-flash" in m:
                    target_model = m
                    break
             else:
                if available_models:
                    target_model = available_models[0]

        model = genai.GenerativeModel(target_model)
        response = model.generate_content("Hello, this is a connectivity test from Some@OS. Are you online?")
        return {"status": "success", "model_used": target_model, "ai_response": response.text}
    except Exception as e:
        return {"status": "error", "message": f"Gemini Error: {str(e)}"}

# ... imports
from crew_manager import CrewManager

# ... setup

@app.websocket("/ws/brain")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    await websocket.send_text("Neural Link Active. CrewAI Systems Online.")
    
    try:
        crew_manager = CrewManager()
    except Exception as e:
        print(f"CrewManager Init Error: {e}")
        await websocket.send_text(f"System Error: Failed to initialize AI Brain. {e}")
        await websocket.close()
        return


    try:
        while True:
            data = await websocket.receive_text()
            await websocket.send_text(f"Commander received: {data}")
            await websocket.send_text("Crew is thinking... (This may take a moment)")
            
            # Execute Crew
            result = await crew_manager.process_command(data)
            
            await websocket.send_text(f"Crew Result:\n{result}")

    except Exception as e:
        print(f"Connection error: {e}")
        try:
            await websocket.send_text(f"Error: {str(e)}")
        except:
            pass # Socket might be already dead

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
