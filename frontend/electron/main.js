const { app, BrowserWindow, screen } = require('electron');
const path = require('path');

// Geliştirme modu mu?
const isDev = !app.isPackaged;

function createWindow() {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;

    // Ana pencereyi oluştur
    const mainWindow = new BrowserWindow({
        width: width,
        height: height,
        webPreferences: {
            nodeIntegration: true, // Güvenlik uyarısı: Production'da false olmalı
            contextIsolation: false, // Hızlı prototip için false, sonra düzelteceğiz
            webviewTag: true // <webview> kullanabilmek için şart
        }
    });

    // İçeriği yükle
    if (isDev) {
        mainWindow.loadURL('http://localhost:5173');
        // Geliştirici araçlarını aç
        mainWindow.webContents.openDevTools();
    } else {
        mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
    }
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
