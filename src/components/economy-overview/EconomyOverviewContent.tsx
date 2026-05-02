import Image from "next/image";

import { tcDelay, tcStagger } from "@/lib/tc-motion";

/* ─── Data ─────────────────────────────────────────────── */

/** Indeks sumbu X (label di bawah chart) */
const chartIndexLabels = Array.from({ length: 24 }, (_, i) => String(i + 1));

/** Nilai ekonomi per round (24 titik) — chart diskala $2K–$9K di sumbu Y */
const economyA = [
    4800, 3200, 7200, 5600, 8400, 6100, 8200, 7800, 5200, 7800, 6700, 8800,
    5100, 4400, 6800, 5900, 8200, 6300, 8700, 7400, 5400, 8600, 6900, 8400,
];
const economyB = [
    4200, 5800, 3900, 7100, 4500, 8200, 5600, 8100, 6800, 5200, 7900, 7600,
    4600, 5500, 4100, 6900, 4800, 8000, 5400, 7800, 6200, 4300, 7500, 8200,
];

const loadouts = [
    { name: "Vandal", img: "/images/icons/wapen/weapon-vandal.png" },
    { name: "Heavy Armor", img: "/images/icons/wapen/weapon-phantom.png" },
];

const roundOutcomes = [
    { label: "Eco",      desc: "0W/4 Rounds" },
    { label: "Semi-Eco", desc: "0W/0 Rounds" },
    { label: "Half-Buy", desc: "0W/3 Rounds" },
    { label: "Full-Buy", desc: "13W/17 Rounds" },
];

/* ─── Line Chart dengan Y-axis dollar ──────────────────── */

function EconomyLineChart() {
    const W   = 560;
    const H   = 82;
    const pL  = 42; // left padding — ruang label $2K / $5K / $9K
    const pR  = 12;
    const pT  = 10;
    const pB  = 10;

    /** Sumbu Y tetap: hanya tiga tick ini (nilai dalam dolar) */
    const yAxisMin = 2000;
    const yAxisMax = 9000;

    const toX = (i: number) =>
        pL + (i / Math.max(economyA.length - 1, 1)) * (W - pL - pR);
    const toY = (v: number) =>
        H - pB - ((Math.min(Math.max(v, yAxisMin), yAxisMax) - yAxisMin) / (yAxisMax - yAxisMin)) * (H - pT - pB);

    const ptsA = economyA.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
    const ptsB = economyB.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");

    const yTicks = [
        { val: 9000, label: "$9k" },
        { val: 5000, label: "$5k" },
        { val: 2000, label: "$2k" },
    ].map(({ val, label }) => ({
        y: H - pB - ((val - yAxisMin) / (yAxisMax - yAxisMin)) * (H - pT - pB),
        label,
    }));

    return (
        <div className="w-full min-w-0 overflow-hidden">
            <svg
                viewBox={`0 0 ${W} ${H}`}
                className="block h-auto w-full max-w-full"
                preserveAspectRatio="none"
                aria-label="Economy chart"
            >
                {/* Grid + label Y: hanya $2k, $5k, $9k */}
                {yTicks.map(({ y, label }) => (
                    <g key={label}>
                        <line
                            x1={pL} x2={W - pR}
                            y1={y}  y2={y}
                            stroke="rgba(255,255,255,0.07)"
                            strokeWidth="1"
                        />
                        <text
                            x={pL - 5} y={y + 3.5}
                            textAnchor="end"
                            fill="rgba(255,255,255,0.3)"
                            fontSize="8.5"
                            fontFamily="inherit"
                        >
                            {label}
                        </text>
                    </g>
                ))}

                {/* Lines */}
                <polyline points={ptsA} fill="none" stroke="rgba(210,48,145,0.9)"  strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                <polyline points={ptsB} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

                {/* Dots A */}
                {economyA.map((v, i) => (
                    <circle key={i} cx={toX(i)} cy={toY(v)} r="2.8" fill="rgb(210,48,145)" />
                ))}
                {/* Dots B */}
                {economyB.map((v, i) => (
                    <circle key={i} cx={toX(i)} cy={toY(v)} r="2.8" fill="rgba(255,255,255,0.65)" />
                ))}
            </svg>

            {/* Indeks 1–24 — grid rapat, tanpa overflow horizontal */}
            <div
                className="grid w-full max-w-full min-w-0 pt-1"
                style={{
                    gridTemplateColumns: "repeat(24, minmax(0, 1fr))",
                    paddingLeft: `${(pL / W) * 100}%`,
                    paddingRight: `${(pR / W) * 100}%`,
                }}
            >
                {chartIndexLabels.map((r) => (
                    <span key={r} className="min-w-0 text-center text-[6px] font-semibold tabular-nums leading-none text-white/30 sm:text-[7px]">
                        {r}
                    </span>
                ))}
            </div>

        </div>
    );
}

/* ─── Half-circle Gauge ─────────────────────────────────── */

function HalfGauge({ team, dollar, value, max = 100, color = "rgb(210,48,145)" }: {
    team: string;
    dollar: string;
    value: number;
    max?: number;
    color?: string;
}) {
    const R    = 22;
    const cx   = 28;
    const cy   = 28;
    const circ = Math.PI * R;
    const off  = circ * (1 - Math.min(value / max, 1));

    return (
        <div className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex flex-col items-center gap-0.5 text-center">
                <p className="text-[9px] font-bold tracking-tight text-white sm:text-[10px]">{team}</p>
                <p className="text-[10px] font-black tabular-nums text-white sm:text-[11px]">{dollar}</p>
            </div>
            <svg viewBox={`0 0 ${cx * 2} ${cy + 3}`} className="w-full" aria-hidden>
                <path
                    d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`}
                    fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round"
                />
                <path
                    d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`}
                    fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
                    strokeDasharray={circ} strokeDashoffset={off}
                />
                <text x={cx} y={cy - 4} textAnchor="middle" fill="white" fontSize="10" fontWeight="900" fontFamily="inherit">
                    {value}%
                </text>
            </svg>
        </div>
    );
}

/* ─── Average Save (tanpa card background) ──────────────── */

function AvgSaveItem({ value, team, label }: { value: string; team: string; label?: string }) {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-0.5 px-1.5 py-0.5 text-center">
            <p className="text-[8px] font-bold text-white sm:text-[9px]">{team}</p>
            <p className="text-sm font-black tabular-nums text-white sm:text-base">{value}</p>
            {label ? (
                <p className="text-[7px] font-semibold uppercase tracking-wide text-white/40 sm:text-[8px]">{label}</p>
            ) : null}
        </div>
    );
}

/* ─── Team Logo + Name row ──────────────────────────────── */

function TeamHeader() {
    return (
        <div className="flex flex-row items-center justify-between gap-2 border-b border-white/8 px-3 py-2 sm:px-4">
            <div className="flex items-center gap-1.5">
                <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-md sm:h-8 sm:w-8">
                    <Image src="/images/teams/paper-rex.png" alt="Paper Rex" fill className="object-contain" sizes="32px" />
                </div>  
                <span className="text-xs font-bold text-white sm:text-sm">PAPER REX</span>
            </div>
            <h2 className="text-[9px] font-bold uppercase tracking-widest text-brand-magenta sm:text-[10px]">
                Economy per round
            </h2>
            <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white sm:text-sm">FNATIC</span>
                <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-md sm:h-8 sm:w-8">
                    <Image src="/images/teams/fanatic.png" alt="Fnatic" fill className="object-contain" sizes="32px" />
                </div>
            </div>
        </div>
    );
}

/* ─── Big Stats Card ────────────────────────────────────── */

function EconomyStatsCard() {
    return (
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-brand-deep">
            {/* Header: logo Tim A kiri, judul tengah, logo Tim B kanan */}
            <TeamHeader />

            {/* Chart */}
            <div className="min-w-0 overflow-hidden px-3 pb-1 pt-3 sm:px-4">
                <EconomyLineChart />
            </div>

            {/* Bottom: performance (gauge) | pemisah | Average Spend + VS */}
            <div className="flex flex-col gap-1.5 border-t border-white/8 px-3 py-2 sm:flex-row sm:items-stretch sm:gap-0 sm:px-4">
                {/* Performance — Cumulative Spent + half gauges */}
                <div className="flex min-w-0 shrink-0 flex-col gap-1 sm:w-[48%] sm:pr-3">
                    <p className="shrink-0 text-center text-[7px] font-bold uppercase tracking-widest text-brand-magenta sm:text-[8px]">
                        Cumulative Spent
                    </p>
                    <div className="flex flex-1 flex-row gap-1.5">
                        <HalfGauge team="PRX" dollar="$132.000" value={84} color="rgb(210,48,145)" />
                        <HalfGauge team="FNC" dollar="$118.400" value={79} color="rgba(255,255,255,0.55)" />
                    </div>
                </div>
                {/* Garis pemisah vertikal (desktop) / horizontal (mobile) */}
                <div className="h-px w-full shrink-0 bg-white/12 sm:hidden" aria-hidden />
                <div className="hidden w-px shrink-0 self-stretch bg-white/12 sm:block" aria-hidden />
                {/* Average Spend — Paper Rex | VS | Fnatic */}
                <div className="flex min-w-0 flex-1 flex-col sm:pl-3">
                    <p className="shrink-0 pb-1 text-center text-[7px] font-bold uppercase tracking-widest text-brand-magenta sm:text-[8px]">
                        Average Spend per Round
                    </p>
                    <div className="flex flex-1 flex-row items-stretch">
                        <AvgSaveItem team="PRX" value="$6.190" />
                        <div className="flex w-7 shrink-0 flex-col items-center justify-center px-0.5 sm:w-8">
                            <span className="text-[10px] font-black tracking-tight text-white/50 sm:text-xs">VS</span>
                        </div>
                        <AvgSaveItem team="FNC" value="$7.950" />
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ─── Spending Trend Card ───────────────────────────────── */

/** Satu nilai persen per baris — pink = terisi, sisa = gelap */
const spendingTrend = [
    { label: "Eco",       pct: 46 },
    { label: "Force Buy", pct: 50 },
    { label: "Half Buy",  pct: 80 },
    { label: "Full Buy",  pct: 92 },
];

function SpendingTrendCard() {
    return (
        <section className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-deep">
            <div className="border-b border-white/8 px-3 py-2 sm:px-4">
                <h2 className="text-center text-[10px] font-bold uppercase tracking-widest text-brand-magenta sm:text-xs">
                    Spending Trend Ratio
                </h2>
            </div>
            <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
                {spendingTrend.map((row) => (
                    <div key={row.label} className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-bold text-white/70 sm:text-[11px]">{row.label}</span>
                        {/* Track gelap penuh; bagian terisi pink solid (100% = full pink) */}
                        <div className="relative overflow-hidden rounded-lg bg-black/45 px-2.5 py-1.5 ring-1 ring-inset ring-white/[0.06]">
                            <div
                                className="absolute inset-y-0 left-0 bg-brand-magenta"
                                style={{ width: `${Math.min(Math.max(row.pct, 0), 100)}%` }}
                            />
                            <div className="relative flex items-center justify-end">
                                <span className="text-sm font-black tabular-nums text-white sm:text-base">
                                    {row.pct}%
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

/* ─── Avg Loadout Card ──────────────────────────────────── */

function AvgLoadoutCard() {
    return (
        <section className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-deep">
            <div className="border-b border-white/8 px-3 py-2 sm:px-4">
                <h2 className="text-center text-[10px] font-bold uppercase tracking-widest text-brand-magenta sm:text-xs">
                    Avg Loadout
                </h2>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-3 sm:gap-4 sm:p-4">
                <div className="flex flex-row gap-2">
                    {loadouts.map((item) => (
                        <div key={item.name} className="flex flex-1 flex-col items-center gap-1">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-white/[0.04] ring-1 ring-inset ring-white/[0.08]">
                                <Image
                                    src={item.img}
                                    alt={item.name}
                                    fill
                                    className="object-contain p-2"
                                    sizes="140px"
                                />
                            </div>
                            <p className="text-[11px] font-bold text-white sm:text-xs">{item.name}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-auto text-center text-2xl font-black tabular-nums tracking-tight text-white sm:text-3xl">
                    $4.100
                </p>
            </div>
        </section>
    );
}

/* ─── Round Outcome Card ────────────────────────────────── */

function RoundOutcomeCard() {
    return (
        <section className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-deep">
            <div className="border-b border-white/8 px-3 py-2 sm:px-4">
                <h2 className="text-center text-[10px] font-bold uppercase tracking-widest text-brand-magenta sm:text-xs">
                    Round Outcome
                </h2>
            </div>
            <div className="flex flex-1 flex-col justify-center p-3 sm:p-4">
                {roundOutcomes.map((r, i) => (
                    <div key={r.label}>
                        {i > 0 && <div className="my-1.5 h-px w-full bg-brand-magenta/40" />}
                        <div className="flex flex-col items-center text-center">
                            <p className="text-xs font-bold text-white sm:text-sm">{r.label}</p>
                            <p className="text-xs text-white/45 sm:text-sm">{r.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

/* ─── Page ──────────────────────────────────────────────── */

const economyBottomCards = [
    { id: "spending", Card: SpendingTrendCard },
    { id: "loadout", Card: AvgLoadoutCard },
    { id: "round", Card: RoundOutcomeCard },
] as const;

export default function EconomyOverviewContent() {
    return (
        <div className="flex flex-col gap-3 sm:gap-4">
            <h1
                className="tc-enter text-xl font-black uppercase tracking-tighter text-white sm:text-2xl"
                style={tcDelay(0)}
            >
                Economy Overview
            </h1>

            <div className="tc-enter tc-card-interactive min-w-0" style={tcStagger(1, 0)}>
                <EconomyStatsCard />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                {economyBottomCards.map(({ id, Card }, i) => (
                    <div
                        key={id}
                        className="tc-enter tc-card-interactive min-h-0 min-w-0"
                        style={tcStagger(2, i)}
                    >
                        <Card />
                    </div>
                ))}
            </div>
        </div>
    );
}
