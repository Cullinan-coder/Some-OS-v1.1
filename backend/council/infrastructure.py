import os
import google.generativeai as genai
from dotenv import load_dotenv
from .personas import AGENT_MAP
from .streamer import stream_manager
import asyncio

load_dotenv()

class CouncilMember:
    def __init__(self, agent_id: str):
        self.id = agent_id.lower()
        self.name = agent_id.capitalize()
        self.persona = AGENT_MAP.get(self.id, "")
        
        env_key = f"GEMINI_KEY_{self.id.upper()}"
        self.api_key = os.getenv(env_key) or os.getenv("GOOGLE_API_KEY")
        
        if not self.api_key:
            print(f"[WARNING] {self.name} icin API Anahtari bulunamadi!")
            self.model = None
        else:
            genai.configure(api_key=self.api_key)
            model_name = 'gemini-2.0-flash' 
            self.model = genai.GenerativeModel(
                model_name=model_name,
                system_instruction=self.persona
            )
            self.chat_session = self.model.start_chat(history=[])

    async def chat(self, message: str) -> str:
        if not self.model:
            err_msg = "HATA: API Anahtari eksik."
            await stream_manager.broadcast({
                "agent_id": self.id, "type": "log", "payload": err_msg
            })
            return err_msg
        
        try:
            # 1. DURUM: CALISIYOR
            await stream_manager.broadcast({
                "agent_id": self.id, 
                "type": "status", 
                "payload": "working"
            })
            await asyncio.sleep(0.5) # UI guncellemesi icin kisa bekleme
            
            # (Opsiyonel) LOG: Dusunuyor...
            await stream_manager.broadcast({
                "agent_id": self.id, 
                "type": "log", 
                "payload": f"Analyzing request: {message[:50]}..."
            })
            await asyncio.sleep(1.0) # Dusunme efekti
            
            # Gemini cagrisi (Senkron olarak yapalim, thread pool sorunlarini elemek icin)
            # Not: Bu main thread'i bloklar ama debug icin gerekli.
            await stream_manager.broadcast({
                "agent_id": self.id, 
                "type": "log", 
                "payload": "Api Request Sent..."
            })
            
            response = self.chat_session.send_message(message)
            
            # SONUCU LOG OLARAK BAS
            final_log = f"Output generated:\n{response.text}"
            await stream_manager.broadcast({
                "agent_id": self.id, 
                "type": "log", 
                "payload": final_log
            })
            
            # Race condition onlemek icin kisa bekleme
            await asyncio.sleep(0.5)
            
            # 2. DURUM: BITTI/BOS
            await stream_manager.broadcast({
                "agent_id": self.id, 
                "type": "status", 
                "payload": "idle"
            })
            
            return response.text
            
        except Exception as e:
            # HATA DURUMU
            err_msg = f"HATA ({self.name}): {str(e)}"
            await stream_manager.broadcast({
                "agent_id": self.id, 
                "type": "log", 
                "payload": err_msg
            })
            await stream_manager.broadcast({
                "agent_id": self.id, 
                "type": "status", 
                "payload": "error"
            })
            return err_msg

_agents = {}

def get_agent(agent_id: str) -> CouncilMember:
    if agent_id not in _agents:
        _agents[agent_id] = CouncilMember(agent_id)
    return _agents[agent_id]
