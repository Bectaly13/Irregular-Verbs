const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
  });

  // Chemin relatif vers le build Ionic
  const indexPath = path.join(__dirname, 'www/index.html');
  win.loadFile(indexPath);

  // DevTools pour debug
  //win.webContents.openDevTools();
}

app.whenReady().then(createWindow);