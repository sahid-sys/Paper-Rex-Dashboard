import Image from "next/image";

import { tcDelay, tcStagger } from "@/lib/tc-motion";

/* ─── Data ──────────────────────────────────────────────── */

const flagsBase = "/images/icons/flags";

/**
 * Aset di `public/images/icons/flags/`: sg, ru, my, id, ph.
 * Semua lima dipakai; sesuaikan `country` / `flagSrc` per pemain jika perlu.
 */
const roster = [
    { heroImg: "/images/heroes/hero-1.png", bgImg: "/images/heroes/role-bg/bg-role-1.png", player: "f0rsakeN",  playerImg: "/images/players/f0rsaken.png",  country: "PH", flagSrc: `${flagsBase}/flag-ph.png`,  kda: "22/17/7" },
    { heroImg: "/images/heroes/hero-4.png", bgImg: "/images/heroes/role-bg/bg-role-4.png", player: "d4v41",     playerImg: "/images/players/d4v41.png",     country: "MY", flagSrc: `${flagsBase}/flag-my.png`,  kda: "16/14/9" },
    { heroImg: "/images/heroes/hero-2.png", bgImg: "/images/heroes/role-bg/bg-role-2.png", player: "Jinggg",    playerImg: "/images/players/jinggg.png",    country: "ID", flagSrc: `${flagsBase}/flag-id.png`,  kda: "15/17/9" },
    { heroImg: "/images/heroes/hero-5.png", bgImg: "/images/heroes/role-bg/bg-role-5.png", player: "PatMen",    playerImg: "/images/players/patmen.png",    country: "SG", flagSrc: `${flagsBase}/flag-sg.png`,  kda: "16/17/6" },
    { heroImg: "/images/heroes/hero-3.png", bgImg: "/images/heroes/role-bg/bg-role-3.png", player: "something", playerImg: "/images/players/something.png", country: "RU", flagSrc: `${flagsBase}/flag-ru.png`,  kda: "14/16/3" },
];

/* ─── Flag ───────────────────────────────────────────────── */

function Flag({ src, code }: { src: string; code: string }) {
    return (
        <div className="relative h-4 w-6 shrink-0 overflow-hidden rounded-sm sm:h-5 sm:w-7">
            <Image
                src={src}
                alt={`Bendera ${code}`}
                fill
                className="object-cover"
                sizes="28px"
            />
        </div>
    );
}

/* ─── Page ───────────────────────────────────────────────── */

export default function TeamCompositionContent() {
    return (
        <div className="flex flex-col gap-5 sm:gap-6">
            <h1
                className="tc-enter text-lg font-black uppercase tracking-tighter text-white sm:text-xl"
                style={tcDelay(0)}
            >
                Team Composition & Performance
            </h1>

            {/* Baris 1 — Hero (gambar ada space, tanpa nama) */}
            <div className="grid grid-cols-5 gap-3 sm:gap-4">
                {roster.map((r, i) => (
                    <div
                        key={r.heroImg}
                        style={tcStagger(0, i)}
                        className="tc-enter tc-card-interactive flex items-end justify-center overflow-hidden rounded-xl border border-white/10 bg-brand-deep p-2.5 sm:rounded-2xl sm:p-3 hover:border-white/25"
                    >
                        <div className="relative aspect-[3/5] w-4/5 overflow-hidden rounded-lg">
                            {/* Layer 1 — role bg (contain agar tidak overflow) */}
                            <Image
                                src={r.bgImg}
                                alt="role bg"
                                fill
                                className="object-contain opacity-55"
                                sizes="(max-width:640px) 20vw, 100px"
                            />
                            {/* Layer 2 — hero full body */}
                            <Image
                                src={r.heroImg}
                                alt={r.player}
                                fill
                                className="object-contain object-bottom"
                                sizes="(max-width:640px) 20vw, 100px"
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Baris 2 — Player (bendera + nama di atas gambar, dalam card) */}
            <div className="grid grid-cols-5 gap-3 sm:gap-4">
                {roster.map((r, i) => (
                    <div
                        key={r.player}
                        style={tcStagger(1, i)}
                        className="tc-enter tc-card-interactive flex flex-col overflow-hidden rounded-xl border border-white/10 bg-brand-deep p-2.5 sm:rounded-2xl sm:p-3 hover:border-white/25"
                    >
                        {/* Flag kiri + nama kanan — di atas gambar */}
                        <div className="mb-2 flex items-center gap-2 px-0.5">
                            <Flag src={r.flagSrc} code={r.country} />
                            <p className="min-w-0 truncate text-[10px] font-bold text-white sm:text-xs">
                                {r.player}
                            </p>
                        </div>
                        {/* Gambar player */}
                        <div className="flex justify-center">
                            <div className="relative aspect-[4/5] w-4/5 overflow-hidden rounded-lg">
                                <Image
                                    src={r.playerImg}
                                    alt={r.player}
                                    fill
                                    className="object-contain object-bottom"
                                    sizes="(max-width:640px) 20vw, 100px"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Baris 3 — KDA */}
            <div className="grid grid-cols-5 gap-3 sm:gap-4">
                {roster.map((r, i) => (
                    <div
                        key={r.player + "-kda"}
                        style={tcStagger(2, i)}
                        className="tc-enter tc-card-interactive flex flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border border-white/10 bg-brand-deep px-2 py-3.5 sm:rounded-2xl sm:px-2.5 sm:py-4 hover:border-white/25"
                    >
                        <p className="text-[7px] font-bold uppercase tracking-widest text-white/30">
                            KDA
                        </p>
                        <p className="text-[11px] font-black tabular-nums tracking-tight text-white sm:text-base md:text-xl">
                            {r.kda}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
