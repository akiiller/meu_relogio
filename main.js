const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 350,
    height: 150,
    alwaysOnTop: true, // Faz a janela flutuar sobre as outras
    frame: false,      // Remove as bordas da janela para um visual de "widget"
    transparent: true, // Permite design personalizado
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');

  // No Linux, isso ajuda a aparecer corretamente no painel/tray
  win.on('minimize', (event) => {
    // Lógica opcional para esconder totalmente se desejar
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});