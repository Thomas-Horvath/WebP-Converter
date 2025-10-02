"use client";

import { useState } from "react";
import { Sparkles, Image, FolderOpen, Settings2, Play, Maximize2, ArrowRightLeft, HelpCircle, X } from "lucide-react";

export default function Guide() {
    const [showCards, setShowCards] = useState(false);
    return (
        <section className=" relative py-12 bg-gradient-to-r from-blue-100 via-sky-100 to-blue-50 text-gray-700 shadow-inner border-b border-blue-200">



            <div className="max-w-auto mx-auto px-6 text-center">
                <div className="flex items-center justify-center gap-4 relative mb-6">
                    <h2 className="text-3xl font-bold text-blue-800 flex items-center gap-2">
                        <Sparkles className="w-6 h-6 text-blue-600" /> Hogyan működik az alkalmazás?
                    </h2>

                    <button
                        onClick={() => setShowCards(!showCards)}
                        className="cursor-pointer w-[8rem] flex items-center justify-evenly gap-2 bg-white/60 hover:bg-white/80 px-3 py-2 rounded-lg shadow text-blue-700 font-medium transition text-sm"
                    >
                        <HelpCircle className="w-5 h-5" />
                        {showCards ? "Bezárás" : "Segítség"}
                    </button>
                </div>


                <p className="text-gray-700 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
                    A <strong>WebP Converter</strong> egy egyszerűen használható eszköz, amellyel bármilyen ismert képformátumot
                    (<code>.jpg</code>, <code>.png</code>, <code>.bmp</code>, <code>.tiff</code>, <code>.heic</code> stb.)
                    könnyedén konvertálhatsz modern és tömör <strong>.webp</strong> formátumba.
                    <br />A folyamat négy egyszerű lépésből áll:
                </p>
            </div>






            {/* Csak akkor látszik, ha kattintott */}
            {showCards && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-xl max-w-auto w-full mx-4 p-8 relative overflow-y-auto max-h-[90vh]">
                        {/* Bezáró gomb */}
                        <button
                            onClick={() => setShowCards(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <h3 className="text-2xl font-bold text-center text-blue-800 mb-6">
                            <HelpCircle className="w-6 h-6 inline-block mr-2 text-blue-600" />
                            Segítség – Lépésről lépésre
                        </h3>


                        {/* 🔢 Lépések sáv */}



                        <div className="flex justify-center items-center mb-10">
                            <div className="flex items-center justify-between w-full max-w-3xl">

                                {/* 1️⃣ */}
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-600 text-white text-lg font-bold shadow">
                                        1
                                    </div>
                                    <span className="mt-2 text-sm font-medium text-blue-800">Forrás</span>
                                </div>

                                <div className="flex-1 h-[2px] bg-blue-300 mx-2"></div>

                                {/* 2️⃣ */}
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-600 text-white text-lg font-bold shadow">
                                        2
                                    </div>
                                    <span className="mt-2 text-sm font-medium text-green-800">Célmappa</span>
                                </div>

                                <div className="flex-1 h-[2px] bg-blue-300 mx-2"></div>

                                {/* 3️⃣ */}
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-600 text-white text-lg font-bold shadow">
                                        3
                                    </div>
                                    <span className="mt-2 text-sm font-medium text-indigo-800">Méretezés</span>
                                </div>

                                <div className="flex-1 h-[2px] bg-blue-300 mx-2"></div>

                                {/* 4️⃣ */}
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-600 text-white text-lg font-bold shadow">
                                        4
                                    </div>
                                    <span className="mt-2 text-sm font-medium text-purple-800">Konvertálás</span>
                                </div>

                            </div>
                        </div>







                        <div className="grid gap-8 text-left
                                        grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 
                                        justify-items-stretch">

                            {/* 1️⃣ Forrás kiválasztása */}
                            <div className="min-w-[260px] bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow border border-blue-100 hover:shadow-lg transition-all flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-3">
                                        <Image className="w-8 h-8 text-blue-600" />
                                        <h3 className="text-lg font-semibold text-blue-800">1. Forrás kiválasztása</h3>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        A <strong>„Képfájl(ok) kiválasztása”</strong> gombbal megadhatod, mely képeket szeretnéd átalakítani.
                                        Egyszerre kijelölhetsz <strong>egy fájlt</strong> vagy <strong>több fájlt</strong> ugyanabból a mappából.
                                        <br />Ha szükséges, később további képeket is hozzáadhatsz a listához.
                                    </p>
                                </div>
                            </div>

                            {/* 2️⃣ Célmappa megadása */}
                            <div className="min-w-[260px] bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow border border-green-100 hover:shadow-lg transition-all flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-3">
                                        <FolderOpen className="w-8 h-8 text-green-600" />
                                        <h3 className="text-lg font-semibold text-green-800">2. Célmappa megadása</h3>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Válaszd ki, hova mentse az alkalmazás a konvertált fájlokat.
                                        Javasolt egy üres vagy külön erre a célra használt mappát választani, így könnyen áttekintheted a kész <code>.webp</code> képeket.
                                    </p>
                                </div>
                            </div>

                            {/* 3️⃣ Méretezés (illusztrált) */}
                            <div className="min-w-[260px] bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow border border-indigo-100 hover:shadow-lg transition-all flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-3">
                                        <Settings2 className="w-8 h-8 text-indigo-600" />
                                        <h3 className="text-lg font-semibold text-indigo-800">3. Méretezés (opcionális)</h3>
                                    </div>
                                    <p className="text-gray-600 mb-2 text-sm leading-relaxed"> Opcionálisan megadhatod a képek <strong>szélességét</strong> és/vagy <strong>magasságát</strong>. Ha csak az egyik értéket adod meg, a program automatikusan kiszámolja a másikat, hogy a kép <strong>ne torzuljon</strong>. Ha mindkettőt megadod, akkor a kép az általad megadott kereten belül marad, és mindig <strong>arányosan méreteződik</strong>.
                                    </p>
                                    {/* 📏 Mini illusztráció */}
                                    <div className="bg-blue-50 border-l-4 border-blue-200 rounded-lg p-3 text-xs text-blue-800 space-y-2">
                                        <div className="flex items-center gap-2">
                                            <Maximize2 className="w-4 h-4" />
                                            <span><strong>Csak szélesség:</strong> a magasság automatikusan igazodik</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <ArrowRightLeft className="w-4 h-4" />
                                            <span><strong>Csak magasság:</strong> a szélesség arányosan változik</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Settings2 className="w-4 h-4" />
                                            <span><strong>Mindkettő:</strong> a kép arányosan fér bele a megadott méretbe</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 4️⃣ Konvertálás */}
                            <div className="min-w-[260px] bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow border border-purple-100 hover:shadow-lg transition-all flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-3">
                                        <Play className="w-8 h-8 text-purple-600" />
                                        <h3 className="text-lg font-semibold text-purple-800">4. Konvertálás</h3>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Ha minden beállítás kész, kattints a <strong>„Konvertálás”</strong> gombra.
                                        Az alkalmazás az összes kiválasztott képet átalakítja <strong>.webp</strong> formátumba, optimalizálja a méretüket, és elmenti őket a célmappába.
                                        <br />A konvertálás gyors, veszteségmentes és webre optimalizált eredményt ad.
                                    </p>
                                    <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded-md text-sm text-yellow-800">
                                        💡 <strong>Fontos:</strong> Ha a fájlnevek nagyon hosszúak (kb. 200+ karakter), előfordulhat, hogy a Windows rendszer nem tudja létrehozni a kimeneti fájlt.
                                        Ilyenkor nevezd át rövidebbre a képet a konvertálás előtt, vagy mentsd egy rövidebb elérési útvonalra.
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            )
            }
        </section >
    );
}
