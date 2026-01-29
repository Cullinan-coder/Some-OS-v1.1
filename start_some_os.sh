#!/bin/bash

# Some@OS Mac/Linux Launcher
echo "=================================================="
echo "    SOME@OS - AI COMMAND CENTER (v1.0)"
echo "=================================================="
echo ""

echo "[1/2] Starting: Backend (Brain Node)..."
# Open a new terminal tab/window for backend
# This complex formatting attempts to handle different terminal emulators, defaulting to standard behavior
if [[ "$OSTYPE" == "darwin"* ]]; then
    osascript -e 'tell application "Terminal" to do script "cd \"'$(pwd)'/backend\" && source venv/bin/activate && uvicorn main:app --reload --port 8000"'
else
    # Linux generic attempt (x-terminal-emulator or gnome-terminal)
    if command -v gnome-terminal &> /dev/null; then
        gnome-terminal -- bash -c "cd backend; source venv/bin/activate; uvicorn main:app --reload --port 8000; exec bash"
    elif command -v x-terminal-emulator &> /dev/null; then
        x-terminal-emulator -e bash -c "cd backend; source venv/bin/activate; uvicorn main:app --reload --port 8000; exec bash"
    else
        echo "Could not detect a compatible terminal emulator for Backend. Please run backend manually."
    fi
fi

echo ""
echo "[2/2] Starting: Frontend (Interface)..."
echo ""
cd frontend
npm run dev
