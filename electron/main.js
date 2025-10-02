// electron/main.js
const { app, BrowserWindow, screen, ipcMain, dialog } = require("electron");
const path = require("path");
const fs = require("fs-extra");
const sharp = require("sharp");

const isDev = !app.isPackaged;


function createWindow() {
    splash = new BrowserWindow({
        width: 600,
        height: 600,
        frame: false,
        alwaysOnTop: true,
        transparent: true,
    });
    splash.loadFile(path.join(__dirname, "splash.html"));




    const { width, height } = screen.getPrimaryDisplay().workAreaSize;


    const win = new BrowserWindow({
        width: Math.floor(width * 1),
        height: Math.floor(height * 1),

        icon: path.join(__dirname, 'logo.png'),
        title: "WebP Converter",
        show: false,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            preload: path.join(__dirname, "preload.js"),
        },
    });

    win.removeMenu();

    if (isDev) {
        win.loadURL("http://localhost:5173");
        // win.webContents.openDevTools(); // devtools
    } else {
        // statikus export esetén a Next export mappáját töltsd
        win.loadFile(path.join(__dirname, "../dist/index.html"));
    }
    win.once("ready-to-show", () => {
        setTimeout(() => {
            splash.destroy();
            win.show();
        }, 1500);
    });
}



app.whenReady().then(createWindow);
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });







//* ---- Beállítások / segédfüggvények ------------------------------------------

const SUPPORTED_EXTS = new Set([
    ".jpg", ".jpeg", ".png", ".bmp", ".tif", ".tiff", ".gif",
    ".webp", ".avif", ".heic", ".heif" // HEIC/HEIF csak akkor, ha a sharp/libvips támogatja a platformodon
]);

function isImageFile(filePath) {
    return SUPPORTED_EXTS.has(path.extname(filePath).toLowerCase());
}



async function ensureDir(dir) {
    await fs.ensureDir(dir);
}

function makeOutputPath(outputDir, inputPath) {
    const base = path.basename(inputPath, path.extname(inputPath));
    return path.join(outputDir, base + ".webp");
}

async function convertOne(inputPath, outputPath, resize) {
    const { width, height } = resize || {};
    await fs.ensureDir(path.dirname(outputPath));
    const pipeline = sharp(inputPath);

    if (width || height) {
        pipeline.resize({
            width: width || null,
            height: height || null,
            fit: "inside",
            withoutEnlargement: false,
        });
    }

    await pipeline
        .toFormat("webp", {
            quality: 80,    // jó általános default
            effort: 4       // 0..6; nagyobb = lassabb, kisebb = gyorsabb
        })
        .toFile(outputPath);
}







//* ---- IPC handlerek ------------------------------------------------------

// 1) Forrás kiválasztása (kép vagy képek)
ipcMain.handle("select-input-files", async () => {
    const res = await dialog.showOpenDialog({
        title: "Válassz ki egy vagy több képfájlt",
        properties: ["openFile", "multiSelections"], // 👈 ez a fontos!
        filters: [
            {
                name: "Képek",
                extensions: [
                    "jpg", "jpeg", "png", "bmp", "tif", "tiff",
                    "gif", "webp", "avif", "heic", "heif"
                ]
            }
        ]
    });

    if (res.canceled || res.filePaths.length === 0) return null;

    return res.filePaths; // ✅ tömbben térünk vissza az összes kiválasztott fájllal
});




// 2) Célmappa kiválasztása
ipcMain.handle("select-output", async () => {
    const res = await dialog.showOpenDialog({
        title: "Válaszd ki a mentési mappát",
        properties: ["openDirectory", "createDirectory"]
    });
    if (res.canceled || res.filePaths.length === 0) return null;
    return res.filePaths[0];
});

// 3) Konvertálás
ipcMain.handle("convert", async (event, payload) => {
    const { inputPaths, outputPath, width, height } = payload || {};



    if (!inputPaths || !outputPath) {
        return { success: false, error: "Hiányzó útvonal(ak)." };
    }

    try {

        await ensureDir(outputPath);

        let images = [];

        if (Array.isArray(inputPaths)) {
            images = inputPaths.filter(isImageFile);
        } else {
            return { success: false, error: "Nincs kiválasztott fájl." };
        }


        if (images.length === 0) {
            return { success: false, error: "Nem található konvertálható kép." };
        }

        let ok = 0, fail = 0;
        for (let i = 0; i < images.length; i++) {
            const inFile = images[i];

            // progress event a render felé (opcionális)
            event.sender.send("convert-progress", {
                current: i + 1,
                total: images.length,
                file: inFile
            });

            try {
                const out = makeOutputPath(outputPath, inFile);
                await convertOne(inFile, out, { width, height });
                ok++;
            } catch (err) {
                fail++;
                // logold, de ne álljon meg az egész
                console.error("Konvertálási hiba:", inFile, err);
            }
        }

        return { success: true, converted: ok, failed: fail, total: images.length };
    } catch (err) {
        console.error(err);
        return { success: false, error: err?.message || "Ismeretlen hiba" };
    }
});
