const { app, BrowserWindow, shell } = require('electron');
const URL_LIVE = 'https://lodestep.onrender.com';

function createWindow() {
  const win = new BrowserWindow({
    width: 1200, height: 800, minWidth: 380, minHeight: 600,
    title: 'Lodestep', icon: __dirname + '/build/icon.png',
    backgroundColor: '#ffffff', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.loadURL(URL_LIVE);
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith(URL_LIVE)) return { action: 'allow' };
    shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith(URL_LIVE)) { e.preventDefault(); shell.openExternal(url); }
  });
  win.webContents.on('did-fail-load', () => {
    win.loadURL('data:text/html,<body style="font-family:sans-serif;text-align:center;padding:4rem"><h2>Lodestep cannot connect</h2><p>Check your internet connection, then press Ctrl+R (Cmd+R on Mac).</p>');
  });
}
const lock = app.requestSingleInstanceLock();
if (!lock) app.quit();
else {
  app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.whenReady().then(createWindow);
  app.on('window-all-closed', () => app.quit());
}
