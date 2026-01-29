from langchain.tools import tool
import subprocess
import os

class LocalExecutionTools:
    
    @tool("Run Application")
    def run_application(command: str):
        """
        Executes a local system command or application.
        Useful for opening applications like Notepad, Calculator, or custom tools.
        Input should be the command to run (e.g., 'notepad.exe' or 'C:/path/to/app.exe').
        """
        try:
            # Güvenlik önlemi: Bazı tehlikeli karakterleri veya komutları filtreleyebiliriz
            if "rm " in command or "del " in command:
                return "Güvenlik Uyarısı: Silme komutları engellendi."
            
            # Arka planda çalıştır (Popen)
            process = subprocess.Popen(command, shell=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
            return f"Komut tetiklendi: {command}. PID: {process.pid}"
        except Exception as e:
            return f"Hata oluştu: {str(e)}"

    @tool("Open Antigravity")
    def open_antigravity(action: str):
        """
        Opens the Antigravity AI Agent application.
        Input action can be 'start', 'debug', or just 'open'.
        """
        path = os.getenv("ANTIGRAVITY_PATH")
        if not path:
            return "Hata: ANTIGRAVITY_PATH çevre değişkeni ayarlanmamış. Lütfen .env dosyasını kontrol et."
        
        try:
            subprocess.Popen(path, shell=True)
            return "Antigravity başlatıldı."
        except Exception as e:
            return f"Antigravity başlatılamadı: {str(e)}"
