import Image from "next/image";

import { tcStagger } from "@/lib/tc-motion";

const siteFilters = ["Attacking", "Defending"];

const siteSuccess = [
    { name: "Site A", pct: 72 },
    { name: "Site B", pct: 90 },
];

const eventRoundsA = [
    { time: "36s", kill: "f0rsaken Planting" },
    { time: "47s", kill: "crashies kill something" },
    { time: "66s", kill: "Boaster kill PatMen" },
    { time: "67s", kill: "alfajer kill d4v4i" },
    { time: "70s", kill: "f0rsaken kill Alfajer" },
    { time: "70s", kill: "crashies defusing" },
    { time: "71s", kill: "kaajak kill f0rsakeN" },
    { time: "72s", kill: "Jinggg kill kaajak" },
    { time: "73s", kill: "Chronicle kill Jinggg" },
];

/* ─── Agent pick rate data ──────────────────────────────── */

type Candle = { o: number; c: number; h: number; l: number };

/** Urutan: Sova, Raze, Viper, Omen, Sage — selaras chart Top Pick */
const agentPickCards = [
    { img: "/images/heroes/hero-icon/Sova_icon 1.png",     pct: 68, trend: [55,60,58,64,66,68] },
    { img: "/images/heroes/hero-icon/Raze_icon 1.png",     pct: 62, trend: [50,52,58,60,61,62] },
    { img: "/images/heroes/hero-icon/Viper_icon 1.png",    pct: 54, trend: [42,45,48,50,52,54] },
    { img: "/images/heroes/hero-icon/displayicon 1.png",   pct: 48, trend: [38,40,42,44,46,48] },
    { img: "/images/heroes/hero-icon/Sage_icon 1.png",     pct: 42, trend: [30,34,36,38,40,42] },
];

/** Buy Type — 3 bar: Eco → Half buy → Full buy */
const buyTypeCandles: { label: string; pct: number; candles: Candle[] }[] = [
    { label: "Eco",      pct: 20, candles: [{o:30,c:38,h:42,l:27},{o:38,c:34,h:40,l:31},{o:34,c:42,h:45,l:32},{o:42,c:38,h:44,l:35},{o:38,c:45,h:48,l:36}] },
    { label: "Half-Buy", pct: 22, candles: [{o:40,c:52,h:55,l:37},{o:52,c:48,h:54,l:44},{o:48,c:58,h:61,l:46},{o:58,c:54,h:60,l:51},{o:54,c:62,h:65,l:52}] },
    { label: "Full-Buy", pct: 58, candles: [{o:55,c:68,h:72,l:50},{o:68,c:62,h:70,l:58},{o:62,c:74,h:78,l:60},{o:74,c:70,h:76,l:67},{o:70,c:80,h:83,l:68}] },
];

const topPickAgentBars = [
    { label: "Sova", pct: 30 },
    { label: "Raze", pct: 80 },
    { label: "Viper", pct: 54 },
    { label: "Omen", pct: 25 },
    { label: "Sage", pct: 60 },
];

/* ─── Cards ─────────────────────────────────────────────── */

function SiteFilterCard() {
    return (
        <section className="flex shrink-0 flex-col overflow-hidden rounded-[18px] bg-brand-deep p-3 sm:p-4">
            <h3 className="text-center text-xs font-bold uppercase tracking-wide text-white/80">
                Filter site
            </h3>
            <div className="mt-3 flex flex-row gap-2 overflow-hidden">
                {siteFilters.map((label) => (
                    <button
                        key={label}
                        type="button"
                        className="min-w-0 flex-1 rounded-lg bg-brand-magenta/90 px-2 py-2.5 text-center text-xs font-bold text-white sm:text-sm"
                    >
                        {label}
                    </button>
                ))}
            </div>
        </section>
    );
}

function SiteSuccessCard() {
    return (
        <section className="flex shrink-0 flex-col overflow-hidden rounded-[18px] bg-brand-deep p-3 sm:p-4">
            <h3 className="text-center text-xs font-bold uppercase tracking-wide text-brand-magenta">
                Site success rate
            </h3>
            <div className="mt-3 flex flex-col justify-between gap-2">
                {siteSuccess.map((s) => {
                    const w = Math.min(Math.max(s.pct, 0), 100);
                    return (
                        <div
                            key={s.name}
                            className="relative overflow-hidden rounded-lg bg-black/45 px-3 py-3 ring-1 ring-inset ring-white/[0.06]"
                        >
                            {/* 100% = bar penuh pink; di bawah 100% sisa kanan gelap */}
                            <div
                                className="absolute inset-y-0 left-0 bg-brand-magenta"
                                style={{ width: `${w}%` }}
                            />
                            <div className="relative flex items-center justify-between gap-2">
                                <span className="text-[11px] font-bold text-white/90 sm:text-xs">{s.name}</span>
                                <span className="text-base font-black tabular-nums text-white sm:text-lg">{s.pct}%</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

function EventLogCard({
    title,
    round,
    lines,
}: {
    title: string;
    round: string;
    lines: { time: string; kill: string }[];
}) {
    const HEADER_H = "h-[2.75rem]";
    return (
        <div className="flex min-h-0 flex-1 flex-row gap-2">
            {/* Kartu kiri — waktu */}
            <section className="flex w-[3.75rem] shrink-0 flex-col overflow-hidden rounded-[18px] bg-brand-deep p-2.5 sm:w-[4.25rem] sm:p-3">
                <div className={`${HEADER_H} flex shrink-0 items-center justify-center`}>
                    <h3 className="text-center text-[9px] font-bold uppercase tracking-wide text-white/60 sm:text-[10px]">
                        Time
                    </h3>
                </div>
                <div className="mt-2 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
                    {lines.map((row, i) => (
                        <div
                            key={i}
                            className="flex min-h-[1.75rem] shrink-0 items-center justify-center rounded-lg bg-brand-magenta/80 px-1 py-1.5 text-[10px] font-black tabular-nums text-white sm:text-[11px]"
                        >
                            {row.time}
                        </div>
                    ))}
                </div>
            </section>

            {/* Kartu kanan — nama kill */}
            <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-[18px] bg-brand-deep p-2.5 sm:p-3">
                <div className={`${HEADER_H} flex shrink-0 flex-col items-center justify-center`}>
                    <h3 className="text-[9px] font-bold uppercase tracking-wide text-brand-magenta sm:text-[10px]">
                        {title}
                    </h3>
                    <p className="mt-0.5 text-[9px] font-semibold tabular-nums text-white/40 sm:text-[10px]">
                        {round}
                    </p>
                </div>
                <div className="mt-2 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
                    {lines.map((row, i) => (
                        <div
                            key={i}
                            className="flex min-h-[1.75rem] shrink-0 items-center rounded-lg bg-brand-magenta/95 px-2.5 py-1.5 text-[10px] font-semibold leading-tight text-white sm:text-[11px]"
                        >
                            {row.kill}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

function MapHeroCard() {
    return (
        <section className="relative shrink-0 overflow-hidden rounded-2xl border-2 border-brand-magenta bg-brand-deep/40 shadow-inner shadow-black/20">
            <div className="relative aspect-square w-full max-h-[min(70vh,32rem)] p-6 sm:p-8">
                <Image
                    src="/images/maps/maps-strategi.png"
                    alt="Peta Strategi"
                    fill
                    priority
                    sizes="(max-width:1024px) 100vw, 700px"
                    className="object-contain p-6 sm:p-8"
                />
            </div>
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent p-3 sm:p-4">
                <div className="flex w-fit flex-row items-center gap-2.5 sm:gap-3">
                    <div className="relative aspect-[5/3] w-[6.5rem] shrink-0 overflow-hidden rounded-md ring-1 ring-white/20 sm:w-[8rem]">
                        <Image
                            src="/images/maps/sunset.png"
                            alt="Mini peta Sunset"
                            fill
                            className="object-cover"
                            sizes="160px"
                        />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-white drop-shadow-md sm:text-xl">
                        Sunset
                    </h2>
                </div>
            </div>
        </section>
    );
}

const iconStatsBase = "/images/heroes/icon-stats";
const iconVsTwoWay = `${iconStatsBase}/icon-vs-two-way.png`;
/** Hanya di tengah skor 7–5, tidak dipakai di kolom stat */
const iconScoreMid = `${iconStatsBase}/stat-pick-2.png`;

/** Pool kolom stat: acak tetap di bawah; stat-pick-2 tidak termasuk */
const scoreStatIconPool = [
    `${iconStatsBase}/stat-combat.png`,
    `${iconStatsBase}/stat-pick-1.png`,
    `${iconStatsBase}/stat-pick-3.png`,
    `${iconStatsBase}/stat-pick-4.png`,
] as const;

/** iconTop = ikon di atas angka; false = ikon di bawah angka */
function iconTopStatsA(n: number): boolean {
    return n >= 5 && n <= 12;
}

function iconTopStatsB(n: number): boolean {
    if (n >= 13 && n <= 14) return false;
    if (n === 15) return true;
    if (n >= 16 && n <= 19) return false;
    if (n >= 20 && n <= 22) return true;
    if (n === 23) return false;
    if (n === 24) return true;
    return false;
}

/** Tim A 1–12: 1–4 ikon bawah, 5–12 ikon atas | Tim B 13–24 sesuai pola */
const statsA = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1;
    return {
        value: String(n),
        icon: scoreStatIconPool[i % 4],
        iconTop: iconTopStatsA(n),
    };
});

const statsB = Array.from({ length: 12 }, (_, i) => {
    const n = i + 13;
    return {
        value: String(n),
        icon: scoreStatIconPool[(i + 2) % 4],
        iconTop: iconTopStatsB(n),
    };
});

function StatMiniIcon({ src }: { src: string }) {
    return (
        <div className="relative h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden>
            <Image src={src} alt="" fill className="object-contain" sizes="16px" />
        </div>
    );
}

function StatColumn({ value, icon, iconTop }: { value: string; icon: string; iconTop: boolean }) {
    const slot = "flex h-3.5 w-full items-center justify-center sm:h-4";
    return (
        <div className="flex min-w-0 shrink-0 flex-col items-center justify-center px-0.5 sm:px-1">
            <div className={slot}>
                {iconTop ? <StatMiniIcon src={icon} /> : null}
            </div>
            <p className="select-none py-0.5 text-center text-[10px] font-black tabular-nums leading-none text-white sm:text-[11px]">
                {value}
            </p>
            <div className={slot}>
                {!iconTop ? <StatMiniIcon src={icon} /> : null}
            </div>
        </div>
    );
}

function TeamPointsCard() {
    const vsIcon = (
        <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-brand-magenta/20 ring-1 ring-brand-magenta/40 sm:h-9 sm:w-9">
            <Image src={iconVsTwoWay} alt="Versus" fill className="object-contain p-1" sizes="36px" />
        </div>
    );
    const scoreMidIcon = (
        <div className="relative h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden>
            <Image src={iconScoreMid} alt="" fill className="object-contain" sizes="16px" />
        </div>
    );

    return (
        <section className="flex shrink-0 flex-col gap-2.5 rounded-[18px] border border-white/10 bg-brand-deep px-2.5 py-2.5 sm:flex-row sm:items-center sm:gap-2 sm:px-3 sm:py-3">
            {/* ── Baris atas mobile: logo + vs + skor ── */}
            <div className="flex flex-row items-center gap-2 sm:contents">
                <div className="flex shrink-0 flex-col items-center gap-1.5">
                    <div className="relative h-7 w-7 overflow-hidden rounded-lg sm:h-9 sm:w-9">
                        <Image src="/images/teams/paper-rex.png" alt="Paper Rex" fill className="object-contain" sizes="36px" />
                    </div>
                    <div className="relative h-7 w-7 overflow-hidden rounded-lg sm:h-9 sm:w-9">
                        <Image src="/images/teams/fanatic.png" alt="Fnatic" fill className="object-contain" sizes="36px" />
                    </div>
                </div>
                <div className="flex flex-1 items-center justify-center sm:hidden">{vsIcon}</div>
                <div className="flex shrink-0 flex-col items-center gap-1 sm:hidden">
                    <p className="text-xs font-black tabular-nums leading-none text-white">7</p>
                    {scoreMidIcon}
                    <p className="text-xs font-black tabular-nums leading-none text-white/40">5</p>
                </div>
            </div>

            {/* ── Stats — kolom bernapas; angka satu garis */}
            <div className="flex min-w-0 flex-1 flex-row items-center gap-1.5 sm:gap-2">
                <div className="flex flex-1 flex-row items-center justify-end gap-1 overflow-x-auto sm:gap-1.5">
                    {statsA.map((s, i) => <StatColumn key={i} {...s} />)}
                </div>
                <div className="hidden shrink-0 px-0.5 sm:flex sm:items-center sm:justify-center">{vsIcon}</div>
                <div className="flex flex-1 flex-row items-center justify-start gap-1 overflow-x-auto sm:gap-1.5">
                    {statsB.map((s, i) => <StatColumn key={i} {...s} />)}
                </div>
            </div>

            {/* Skor desktop */}
            <div className="hidden shrink-0 flex-col items-center gap-1.5 pl-1 sm:flex">
                <p className="text-sm font-black tabular-nums leading-none text-white">7</p>
                {scoreMidIcon}
                <p className="text-sm font-black tabular-nums leading-none text-white/40">5</p>
            </div>
        </section>
    );
}

/* ─── Agent Performance Section ─────────────────────────── */

function Sparkline({ data }: { data: number[] }) {
    const W = 80; const H = 28;
    const min = Math.min(...data); const max = Math.max(...data);
    const range = max - min || 1;
    const toX = (i: number) => (i / (data.length - 1)) * W;
    const toY = (v: number) => H - ((v - min) / range) * (H - 4) - 2;
    const pts = data.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
    const lastX = toX(data.length - 1); const lastY = toY(data[data.length - 1]);
    return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" preserveAspectRatio="none" aria-hidden>
            <polyline points={pts} fill="none" stroke="rgba(210,48,145,0.7)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={lastX} cy={lastY} r="2.5" fill="rgb(210,48,145)" />
        </svg>
    );
}

/* Bar chart siku-siku: % di atas tiap bar, nama di bawah */
function BarChart({ bars }: { bars: { label: string; pct: number }[] }) {
    const W = 80;
    const barH = 32;   // tinggi area bar
    const labelH = 10; // tinggi area label bawah
    const pctH = 8;    // tinggi area % atas
    const H = pctH + barH + labelH;
    const n = bars.length;
    const slotW = W / n;
    const barW = slotW * 0.65;
    const maxPct = Math.max(...bars.map(b => b.pct));

    return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
            {bars.map((b, i) => {
                const cx = slotW * i + slotW / 2;
                const fillH = (b.pct / maxPct) * barH;
                const barY = pctH + (barH - fillH);
                const bullish = b.pct >= (bars[i - 1]?.pct ?? b.pct);
                const fill = bullish ? "rgb(210,48,145)" : "rgba(255,255,255,0.35)";
                return (
                    <g key={i}>
                        {/* Bar siku-siku */}
                        <rect
                            x={cx - barW / 2} y={barY}
                            width={barW} height={fillH}
                            fill={fill}
                        />
                        {/* % di atas bar */}
                        <text
                            x={cx} y={barY - 1.5}
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.75)"
                            fontSize="5.5"
                            fontWeight="700"
                            fontFamily="inherit"
                        >
                            {b.pct}%
                        </text>
                        {/* Nama di bawah bar */}
                        <text
                            x={cx} y={H - 1}
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.45)"
                            fontSize={n >= 5 || bars.some(x => x.label.length > 7) ? "4" : "5"}
                            fontFamily="inherit"
                        >
                            {b.label}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

function AgentPickCard({ img, pct, trend }: { img: string; pct: number; trend: number[] }) {
    const W = 60; const H = 22;
    const min = Math.min(...trend); const max = Math.max(...trend);
    const range = max - min || 1;
    const toX = (i: number) => (i / (trend.length - 1)) * W;
    const toY = (v: number) => H - ((v - min) / range) * (H - 4) - 2;
    const pts = trend.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
    const lx = toX(trend.length - 1); const ly = toY(trend[trend.length - 1]);

    return (
        <div className="tc-card-interactive flex items-stretch gap-1.5 overflow-hidden rounded-xl border border-white/10 bg-brand-deep p-1.5">
            {/* Hero 30% — kiri */}
            <div className="relative w-[30%] shrink-0 overflow-hidden rounded-md">
                <Image src={img} alt="hero" fill className="object-contain object-bottom" sizes="40px" />
            </div>
            {/* Stats 70% — kanan */}
            <div className="flex w-[70%] flex-col justify-center gap-1">
                <span className="text-[8px] font-black tabular-nums text-brand-magenta">{pct}%</span>
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full" preserveAspectRatio="none" aria-hidden>
                    <polyline points={pts} fill="none" stroke="rgba(210,48,145,0.7)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                    <circle cx={lx} cy={ly} r="2.2" fill="rgb(210,48,145)" />
                </svg>
            </div>
        </div>
    );
}


function AgentPerformanceSection() {
    return (
        <div className="flex flex-col gap-2 sm:gap-2.5">
            {/* Title card — full width */}
            <div className="rounded-xl border border-white/10 bg-brand-deep px-4 py-2">
                <h2 className="text-center text-xs font-bold uppercase tracking-widest text-brand-magenta sm:text-sm">
                    Agent Performance (Map)
                </h2>
            </div>

            {/* Layout: Top Pick Rates (kiri, tinggi) | kanan 3×2 grid */}
            <div className="flex gap-2 sm:gap-2.5">

                {/* Kiri — Top Pick Rates card, tinggi sejajar kanan */}
                <div className="flex w-[8rem] shrink-0 flex-col gap-2 self-stretch overflow-hidden rounded-xl border border-white/10 bg-brand-deep p-2.5 sm:w-[9rem]">
                    <p className="text-center text-[7px] font-bold uppercase tracking-widest text-white/50 sm:text-[8px]">
                        Top Pick Rates
                    </p>
                    <div className="flex flex-1 items-end">
                        <BarChart bars={topPickAgentBars} />
                    </div>
                </div>

                {/* Kanan — grid 3 kolom × 2 baris: 5 hero card + Buy Type paling kanan */}
                <div className="grid flex-1 grid-cols-3 gap-2 sm:gap-2.5">
                    {/* Slot 1–5: 5 hero card */}
                    {agentPickCards.map((c, i) => (
                        <AgentPickCard key={i} img={c.img} pct={c.pct} trend={c.trend} />
                    ))}
                    {/* Slot 6 (kanan bawah): Buy Type card */}
                    <div className="tc-card-interactive flex flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border border-white/10 bg-brand-deep p-2">
                        <p className="text-center text-[7px] font-bold uppercase tracking-widest text-white/50 sm:text-[8px]">
                            Buy Type
                        </p>
                        <BarChart bars={buyTypeCandles.map(b => ({ label: b.label, pct: b.pct }))} />
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ─── Page ───────────────────────────────────────────────── */

export default function MapStrategyContent() {
    return (
        <div className="flex min-w-0 flex-col gap-4 sm:gap-5">
            <div className="flex min-h-0 min-w-0 flex-col gap-4 sm:gap-5 lg:grid lg:grid-cols-[1fr_minmax(0,17.5rem)] lg:grid-rows-1 lg:items-start xl:grid-cols-[1fr_minmax(0,18.5rem)]">
                {/* Kolom kiri: peta + stats + agent performance */}
                <div className="flex min-w-0 flex-col gap-4">
                    <div className="tc-enter tc-card-interactive min-w-0" style={tcStagger(0, 0)}>
                        <MapHeroCard />
                    </div>
                    <div className="tc-enter tc-card-interactive min-w-0" style={tcStagger(1, 0)}>
                        <TeamPointsCard />
                    </div>
                    <div className="tc-enter tc-card-interactive min-w-0" style={tcStagger(2, 0)}>
                        <AgentPerformanceSection />
                    </div>
                </div>
                {/* Kolom kanan: filter + event log */}
                <aside className="flex min-h-0 min-w-0 flex-col gap-4 lg:pl-0.5">
                    <div className="tc-enter tc-card-interactive min-w-0" style={tcStagger(3, 0)}>
                        <SiteFilterCard />
                    </div>
                    <div className="tc-enter tc-card-interactive min-w-0" style={tcStagger(4, 0)}>
                        <SiteSuccessCard />
                    </div>
                    <div className="tc-enter tc-card-interactive min-h-0 min-w-0" style={tcStagger(5, 0)}>
                        <EventLogCard title="Event log" round="Round 1  " lines={eventRoundsA} />
                    </div>
                </aside>
            </div>
        </div>
    );
}
