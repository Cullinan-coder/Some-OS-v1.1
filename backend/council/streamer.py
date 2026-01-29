from fastapi import WebSocket
from typing import List
import json

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        print(f"[STREAM] New connection. Total: {len(self.active_connections)}")

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
            print(f"[STREAM] Client disconnected. Total: {len(self.active_connections)}")

    async def broadcast(self, message: dict):
        """
        Tüm bağlı istemcilere (Frontend) mesaj gönderir.
        """
        print(f"[STREAM DEBUG] Broadcasting: {message} to {len(self.active_connections)} clients")
        to_remove = []
        for connection in self.active_connections:
            try:
                await connection.send_text(json.dumps(message))
            except Exception as e:
                print(f"[STREAM ERROR] {e}")
                to_remove.append(connection)
        
        # Ölü bağlantıları temizle
        for dead_conn in to_remove:
            self.disconnect(dead_conn)

# Global Manager
stream_manager = ConnectionManager()
