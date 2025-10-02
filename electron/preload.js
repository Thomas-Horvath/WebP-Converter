// electron/preload.js
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
    selectInputFiles: () => ipcRenderer.invoke("select-input-files"),
    selectOutput: () => ipcRenderer.invoke("select-output"),
    convert: (opts) => ipcRenderer.invoke("convert", opts),
    onProgress: (cb) => {
        const listener = (_event, data) => cb(data);
        ipcRenderer.on("convert-progress", listener);
        return () => ipcRenderer.removeListener("convert-progress", listener);
    }
});
