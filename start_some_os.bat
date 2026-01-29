@echo off
TITLE Some@OS Command Center Launcher
COLOR 0A
CLS

ECHO ==================================================
ECHO     SOME@OS - AI COMMAND CENTER (v1.0)
ECHO ==================================================
ECHO.
ECHO [1/2] Baslatiliyor: Backend (Brain Node)...
start "Some@OS Backend" /min cmd /k "cd backend & venv\Scripts\activate & uvicorn main:app --reload --port 8000"

ECHO.
ECHO [2/2] Baslatiliyor: Frontend (Interface)...
ECHO.
cd frontend
npm run dev

ECHO.
ECHO Sistem baslatildi. Pencereyi kapatabilirsiniz.
PAUSE
