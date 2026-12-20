/**
 * Janela Desktop do Atlas da IA (Electron).
 * Usa porta fixa (41739, com fallback) para preservar localStorage entre sessões
 * e abre todos os links externos no navegador padrão do sistema.
 */
const { app, BrowserWindow, shell } = require("electron");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const CLIENT_DIR = app.isPackaged
  ? path.join(process.resourcesPath, "client")
  : path.join(__dirname, "..", "dist", "client");

const PREFERRED_PORTS = [41739, 41740, 41741, 41742, 41743, 41744, 41745];

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".txt": "text/plain; charset=utf-8",
  ".ico": "image/x-icon",
};

function createLocalServer() {
  return http.createServer((req, res) => {
    let requested;
    try {
      const url = new URL(req.url || "/", "http://127.0.0.1");
      requested = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400, { "content-type": "text/plain; charset=utf-8" });
      res.end("Bad Request");
      return;
    }

    const safe = path.normalize(requested).replace(/^(\.\.(\/|\\|$))+/, "");
    let file = path.join(CLIENT_DIR, safe);
    if (!file.startsWith(CLIENT_DIR)) {
      res.writeHead(403);
      res.end();
      return;
    }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      file = path.join(file, "index.html");
    }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      file = path.join(CLIENT_DIR, "index.html");
    }
    const ext = path.extname(file);
    res.writeHead(200, { "content-type": TYPES[ext] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
}

function listenOnFixedPort(server, ports) {
  return new Promise((resolve, reject) => {
    let idx = 0;
    const tryNext = () => {
      const port = idx < ports.length ? ports[idx++] : 0;
      server.once("error", (err) => {
        if (err.code === "EADDRINUSE" && port !== 0) {
          tryNext();
        } else {
          reject(err);
        }
      });
      server.listen(port, "127.0.0.1", () => {
        const address = server.address();
        if (!address || typeof address === "string") {
          reject(new Error("Não foi possível abrir a porta local."));
          return;
        }
        resolve(address.port);
      });
    };
    tryNext();
  });
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  let mainWindow = null;

  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    const server = createLocalServer();
    const port = await listenOnFixedPort(server, PREFERRED_PORTS);
    const localOrigin = `http://127.0.0.1:${port}`;

    mainWindow = new BrowserWindow({
      width: 1280,
      height: 820,
      minWidth: 380,
      minHeight: 600,
      title: "Atlas da IA",
      webPreferences: {
        contextIsolation: true,
        nodeIntegration: false,
      },
    });

    // Open all external links in the OS default browser, never inside Electron
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      if (url.startsWith("http://") || url.startsWith("https://")) {
        shell.openExternal(url);
      }
      return { action: "deny" };
    });

    mainWindow.webContents.on("will-navigate", (event, url) => {
      if (!url.startsWith(localOrigin)) {
        event.preventDefault();
        if (url.startsWith("http://") || url.startsWith("https://")) {
          shell.openExternal(url);
        }
      }
    });

    await mainWindow.loadURL(`${localOrigin}/`);
  });

  app.on("window-all-closed", () => {
    app.quit();
  });
}
