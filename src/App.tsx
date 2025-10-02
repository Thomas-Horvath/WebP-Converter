"use client";
import { useState } from "react";
import {
  FolderOpen,
  Image,
  Play,
  Scan,
  ArrowDownToLine,
  Ruler,
  CheckCircle2,
  AlertTriangle,
  Plus,

} from "lucide-react";
import Guide from "./guide/page";



type Status =
  | { type: "pending"; msg: string }
  | { type: "success"; msg: string }
  | { type: "error"; msg: string }
  | null;


export default function Home() {
  const [inputFiles, setInputFiles] = useState<string[]>([]); // fájlok listája
  const [outputPath, setOutputPath] = useState<string>("");   // célmappa
  const [width, setWidth] = useState<string>("");             // szélesség (string inputból)
  const [height, setHeight] = useState<string>("");           // magasság (string inputból)
  const [status, setStatus] = useState<Status>(null);         // státusz objektum


  const selectInputFiles = async () => {
    const files = await window.api.selectInputFiles();
    if (files && files.length > 0) {
      setInputFiles(files); // mindig tömb
    }
  };

  const addMoreFiles = async () => {
    const files = await window.api?.selectInputFiles(); // ez mindig tömb
    if (files && files.length > 0) {
      // Új fájlok hozzáadása a régiekhez, duplikátumok kiszűrésével
      setInputFiles(prev => {
        const merged = [...prev, ...files];
        return [...new Set(merged)]; // eltávolítja a duplikátumokat
      });
    }
  };





  const selectOutput = async () => {
    const result = await window.api.selectOutput();
    if (result) setOutputPath(result);
  };



  const handleConvert = async () => {
    if (inputFiles.length === 0 || !outputPath) {
      setStatus({ type: "error", msg: "Kérlek válassz forrást és célmappát!" });
      return;
    }
    setStatus({ type: "pending", msg: "Konvertálás folyamatban..." });

    const result = await window.api?.convert({
      inputPaths: inputFiles,
      outputPath,
      width: width ? parseInt(width) : null,
      height: height ? parseInt(height) : null,
    });

    if (result?.success) {
      setStatus({ type: "success", msg: "Sikeresen konvertálva ✅" });
      // ⬇️ Visszaállítás 2-3 másodperc után
      setTimeout(() => {
        setInputFiles([]);
        setOutputPath("");
        setWidth("");
        setHeight("");
        setStatus(null);
      }, 3000);


    } else {
      setStatus({ type: "error", msg: "Hiba történt a konvertálás során ❌" });
    }
  };

  return (
    <main className="bg-bg text-text min-h-screen flex flex-col bg-gradient-to-br from-sky-50 via-blue-50 to-white">



      {/* Header */}
      <header className="w-full bg-blue-600 text-white py-5 shadow-lg backdrop-blur-md bg-opacity-90">
        <h1 className="text-center text-3xl font-bold tracking-wide">
          <Scan className="inline-block w-8 h-8 mr-2 -mt-1" /> WebP Converter
        </h1>
      </header>




      {/* Részletes infó szekció */}
      {/* Segédlet csak gombnyomásra */}
      <Guide />






      {/* Fő tartalom */}
      <section className="flex-1 w-full max-w-7xl mx-auto px-6 py-10">

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Forrás kártya */}
          <div className="backdrop-blur-md bg-white/70 shadow-md rounded-xl p-6 border border-blue-100 flex flex-col">
            <h2 className="text-lg font-semibold text-blue-700 mb-4 flex items-center gap-2">
              <Image className="w-5 h-5" /> Forrás képfájl(ok)
            </h2>


            {inputFiles.length === 0 ? (

              <button
                onClick={selectInputFiles}
                className="cursor-pointer group w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium shadow hover:shadow-lg transition-all hover:scale-[1.02]"
              >
                <Image className="w-5 h-5 group-hover:rotate-6 transition-transform" />
                Válassz képfájlt vagy több fájlt
              </button>
            ) : (

              <button
                onClick={addMoreFiles}
                className="cursor-pointer group w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-medium shadow hover:shadow-lg transition-all hover:scale-[1.02]"
              >
                <Plus className="w-5 h-5 group-hover:rotate-6 transition-transform" /> További képek hozzáadása
              </button>

            )
            }


            {inputFiles.length > 0 && (
              <div>
                <p className="mt-2">✅ {inputFiles.length} fájl kiválasztva:</p>
                <div className="mt-3 text-xs text-gray-600 max-h-32 overflow-y-auto max-w-full border-t pt-2 space-y-1">
                  <ul className="list-disc list-inside">
                    {inputFiles.map((f, i) => (
                      <li key={i} className="break-words whitespace-normal overflow-hidden text-ellipsis">{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Célmappa kártya */}
          <div className="backdrop-blur-md bg-white/70 shadow-md rounded-xl p-6 border border-green-100 flex flex-col">
            <h2 className="text-lg font-semibold text-green-700 mb-4 flex items-center gap-2">
              <FolderOpen className="w-5 h-5" /> Mentési mappa
            </h2>
            <button
              onClick={selectOutput}
              className="cursor-pointer group flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-medium shadow hover:shadow-lg transition-all hover:scale-[1.02]"
            >
              <ArrowDownToLine className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              Válassz célmappát
            </button>
            {outputPath && (
              <p className="mt-3 text-xs text-gray-600 break-all">
                ✅ {outputPath}
              </p>
            )}
          </div>
        </div>




        {/* Méretezés */}
        <div className="mb-10 backdrop-blur-md bg-white/70 shadow-md rounded-xl p-6 border border-indigo-100">
          <h2 className="text-lg font-semibold text-indigo-700 mb-4 flex items-center gap-2">
            <Ruler className="w-5 h-5" /> Kép mérete (opcionális)
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">Szélesség (px)</label>
              <input
                type="number"
                placeholder="Eredeti"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/80"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">Magasság (px)</label>
              <input
                type="number"
                placeholder="Eredeti"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/80"
              />
            </div>
          </div>
        </div>



        {/* Konvertálás gomb */}
        <div className="flex justify-center">
          <button
            onClick={handleConvert}
            className="cursor-pointer group flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all hover:scale-[1.05]"
          >
            <Play className="w-6 h-6 group-hover:rotate-90 transition-transform" />
            Konvertálás
          </button>
        </div>




        {/* Állapot üzenet */}
        {status && (
          <div
            className={`mt-8 p-4 rounded-lg text-center font-semibold ${status.type === "success"
              ? "bg-green-100 text-green-700"
              : status.type === "error"
                ? "bg-red-100 text-red-700"
                : "bg-blue-100 text-blue-700"
              }`}
          >
            {status.type === "success" && <CheckCircle2 className="w-6 h-6 inline-block mr-2" />}
            {status.type === "error" && <AlertTriangle className="w-6 h-6 inline-block mr-2" />}
            {status.msg}
          </div>
        )}
      </section>




      {/*  Footer */}
      <footer className="w-full bg-gray-100 py-4 text-center text-sm text-gray-500 border-t">
        © 2025 WebP Converter — Készítette: <span className="font-medium">Thomas Horváth</span>
      </footer>
    </main>
  );
}
