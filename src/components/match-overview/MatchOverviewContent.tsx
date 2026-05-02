import Image from "next/image";

import { tcDelay, tcStagger } from "@/lib/tc-motion";

type StatRow = { left: string; right: string; center?: string };

/** Baris statistik: pill kiri + bar putih + pill kanan */
const statRows: StatRow[] = [
    { left: "2", right: "6", center: "Pistol Round Won" },
    { left: "47", right: "58", center: "First Kills" },
    { left: "13", right: "34", center: "Sniper Kills" },
    { left: "69%", right: "68%", center: "KAST" },
    { left: "6/55", right: "3/57", center: "Clutches" },
];

/** Tiga baris tipis: K / D / A (kills, deaths, assists per tim) */
const statRowsKda: StatRow[] = [
    { left: "362", right: "357", center: "K" },
    { left: "357", right: "362", center: "D" },
    { left: "377", right: "367", center: "A" },
];

type MapRow = {
    name: string;
    subtitle: string;
    outcome: "W" | "L";
    score: string;
    img: string;
};

const mapRows: MapRow[] = [
    { name: "Sunset", subtitle: "PRX Pick", outcome: "W", score: "13-11", img: "/images/maps/sunset.png" },
    { name: "Icebox", subtitle: "FNC Pick", outcome: "L", score: "15-17", img: "/images/maps/icebox.png" },
    { name: "Pearl",  subtitle: "PRX Pick", outcome: "W", score: "13-10",  img: "/images/maps/pearl.png"  },
    { name: "Lotus",  subtitle: "FNC Pick", outcome: "W", score: "14-12", img: "/images/maps/lotus.png" },
];

export default function MatchOverviewContent() {
    return (
        <div className="flex w-full min-w-0 flex-col gap-4 sm:gap-5">
            {/* Header: judul di atas di mobile, sejajar dari sm+ */}
            <div className="flex w-full min-w-0 flex-col items-stretch gap-3 sm:flex-row sm:gap-5">
                <div
                    className="tc-enter flex min-w-0 flex-col justify-center pl-0.5 sm:max-w-[16rem] sm:pl-1 sm:pr-2"
                    style={tcDelay(24)}
                >
                    <p className="text-center text-sm font-bold leading-snug text-white sm:text-lg md:text-xl">
                        Match Overview
                    </p>
                    <p className="mt-1 hidden text-xs font-semibold leading-snug text-white/60 sm:block sm:text-sm md:text-base text-center">
                        VCT Master Toronto Grand Finals
                    </p>
                </div>
           
                <div
                    className="tc-enter tc-card-interactive flex min-h-[4.75rem] w-full min-w-0 flex-1 items-center overflow-hidden rounded-[18px] bg-brand-magenta px-2 py-2.5 sm:h-[clamp(4.5rem,10vw,6.45rem)] sm:px-5 sm:py-2.5"
                    style={tcDelay(96)}
                >
                    <div className="flex w-full min-w-0 flex-wrap items-center justify-center gap-x-2 gap-y-1.5 sm:flex-nowrap sm:gap-6">
                        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded sm:h-16 sm:w-16">
                            <Image
                                src="/images/teams/paper-rex.png"
                                alt="Paper Rex"
                                fill
                                className="object-contain p-1"
                                sizes="64px"
                            />
                        </div>
                        <span className="max-w-[6.5rem] truncate text-xs font-bold text-white/90 sm:max-w-[8.5rem] sm:text-lg md:text-xl">
                            PRX
                        </span>
                        <span className="px-1 font-black text-white tabular-nums text-xl sm:px-2 sm:text-3xl">
                            3
                        </span>
                        <span className="px-0.5 text-sm font-bold text-white/80 sm:px-2 sm:text-xl">
                            VS
                        </span>
                        <span className="px-1 font-black text-white tabular-nums text-xl sm:px-2 sm:text-3xl">
                            1
                        </span>
                        <span className="max-w-[6.5rem] truncate text-right text-xs font-bold text-white/90 sm:max-w-[8.5rem] sm:text-lg md:text-xl">
                            FNC
                        </span>
                        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded sm:h-16 sm:w-16">
                            <Image
                                src="/images/teams/fanatic.png"
                                alt="Fnatic"
                                fill
                                className="object-contain p-1"
                                sizes="64px"
                            />
                        </div>
                    </div>
                </div>
            </div>
     
            {/* Tambahkan padding top di bagian grid ke-3 card */}
            <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 pt-4 sm:pt-6 md:pt-8 lg:grid-cols-3 lg:gap-5 lg:[grid-template-columns:minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
                {/* Panel kiri: Stats */}
                <aside
                    className="tc-enter tc-card-interactive flex min-h-0 flex-col overflow-hidden rounded-[18px] bg-match-panel-left lg:min-h-[35.25rem]"
                    style={tcStagger(2, 0)}
                >
                    {/* Title di tengah atas, besar dan rata dengan card lain */}
                    <div className="flex items-center justify-center h-20">
                        <h2 className="text-[1.35rem] font-extrabold tracking-wide text-white uppercase text-center select-none leading-none">
                            Stats
                        </h2>
                    </div>
                    {/* Logo dan Nama Tim - pink blok mentok sisi card */}
                    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
                        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 rounded-[10px] bg-brand-magenta py-1.5 pl-2 pr-3 sm:min-w-[7.5rem] sm:max-w-[13rem] sm:rounded-r-[10px] sm:rounded-l-none sm:py-1 sm:pl-0">
                            <span className="truncate text-right text-sm font-bold text-white sm:text-base">
                                Paper Rex
                            </span>
                            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-white/40 sm:h-10 sm:w-10">
                                <Image
                                    src="/images/teams/paper-rex.png"
                                    alt="PAPER"
                                    fill
                                    className="object-contain p-0.5"
                                    sizes="40px"
                                />
                            </div>
                        </div>
                        <div className="flex min-w-0 flex-1 items-center justify-start gap-2 rounded-[10px] bg-brand-magenta py-1.5 pl-3 pr-2 sm:ml-1 sm:min-w-[7.5rem] sm:max-w-[13rem] sm:rounded-l-[10px] sm:rounded-r-none sm:py-1 sm:pl-2 sm:pr-1.5">
                            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-white/40 sm:h-10 sm:w-10">
                                <Image
                                    src="/images/teams/fanatic.png"
                                    alt="Fnatic"
                                    fill
                                    className="object-contain p-0.5"
                                    sizes="40px"
                                />
                            </div>
                            <span className="truncate text-left text-sm font-bold text-white sm:text-base">
                                FNATIC
                            </span>
                        </div>
                    </div>
             
                    {/* Satu lebar kolom untuk semua baris: pill | tengah | pill (rata) */}
                    <div className="mt-3.5 flex flex-1 flex-col gap-2 px-3 pb-4 sm:px-5 sm:pb-5">
                        {statRows.map((row, i) => (
                            <div
                                key={i}
                                className="tc-card-interactive grid h-10 w-full min-w-0 grid-cols-[minmax(3.25rem,22%)_1fr_minmax(3.25rem,22%)] items-stretch overflow-hidden rounded-[7px] bg-white sm:grid-cols-[4.5rem_1fr_4.5rem]"
                            >
                                <div className="flex items-center justify-end bg-brand-magenta px-2 sm:px-2.5">
                                    <span className="w-full truncate text-right text-sm font-bold text-white sm:text-base">
                                        {row.left}
                                    </span>
                                </div>
                                <div className="flex min-w-0 items-center justify-center bg-white px-0.5 sm:px-1">
                                    <span className="truncate text-center text-sm font-bold text-brand-deep sm:text-base md:text-lg">
                                        {row.center ?? ""}
                                    </span>
                                </div>
                                <div className="flex items-center justify-start bg-brand-magenta px-2 sm:px-2.5">
                                    <span className="w-full truncate text-left text-sm font-bold text-white sm:text-base">
                                        {row.right}
                                    </span>
                                </div>
                            </div>
                        ))}
                        <div className="mt-2 flex flex-col gap-0.5 border-t border-white/10 pt-2">
                            {statRowsKda.map((row, i) => (
                                <div
                                    key={`kda-${i}`}
                                    className="tc-card-interactive grid h-7 w-full min-w-0 grid-cols-[minmax(3.25rem,22%)_1fr_minmax(3.25rem,22%)] items-stretch overflow-hidden rounded-[7px] bg-white sm:h-8 sm:grid-cols-[4.5rem_1fr_4.5rem]"
                                >
                                    <div className="flex items-center justify-end bg-brand-magenta px-2 sm:px-2.5">
                                        <span className="w-full truncate text-right text-xs font-bold text-white sm:text-sm">
                                            {row.left}
                                        </span>
                                    </div>
                                    <div className="flex min-w-0 items-center justify-center bg-white px-1">
                                        <span className="text-center text-xs font-bold text-brand-deep sm:text-sm">
                                            {row.center ?? ""}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-start bg-brand-magenta px-2 sm:px-2.5">
                                        <span className="w-full truncate text-left text-xs font-bold text-white sm:text-sm">
                                            {row.right}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
               
               
                </aside>

                {/* Tengah: MVP Card */}
                <section
                    className="tc-enter tc-card-interactive relative flex min-h-0 flex-col overflow-hidden rounded-[18px] bg-brand-deep lg:min-h-[35.25rem]"
                    style={tcStagger(2, 1)}
                >
                    {/* Title sejajar, besar */}
                    <div className="flex items-center justify-center h-20">
                        <h2 className="text-[1.35rem] font-extrabold tracking-wide text-white uppercase text-center select-none leading-none">
                            MVP Card
                        </h2>
                    </div>
                    <div className="flex flex-1 flex-col items-center px-4 pb-4 pt-2">
                        <div className="relative aspect-square w-full max-w-[270px] overflow-hidden rounded-lg">
                            <Image
                                src="/images/players/f0rsaken.png"
                                alt="f0rsaken MVP"
                                fill
                                className="object-cover object-top"
                                sizes="270px"
                            />
                        </div>
                        <div className="mt-5 w-full max-w-[270px] text-center">
                            <p className="text-lg font-bold tracking-tight text-white sm:text-xl">
                                f0rsakeN
                            </p>
                            <p className="mt-1 text-sm text-white/65 sm:text-base">
                                Jason Susanto
                            </p>
                        </div>
                    </div>
                    <div className="-mt-2 flex w-full shrink-0 gap-2 pb-5">
                        <div className="flex min-h-[5.5rem] flex-1 flex-col items-center justify-center gap-1.5 rounded-r-[16px] bg-brand-magenta px-3 py-3 text-center sm:min-h-[6rem] sm:rounded-r-[18px] sm:px-4">
                            <span className="text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
                                ACS
                            </span>
                            <span className="text-2xl font-normal tabular-nums text-white sm:text-3xl">
                                220
                            </span>
                        </div>
                        <div className="flex min-h-[5.5rem] flex-1 flex-col items-center justify-center gap-1.5 rounded-l-[16px] bg-brand-magenta px-3 py-3 text-center sm:min-h-[6rem] sm:rounded-l-[18px] sm:px-4">
                            <span className="text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
                                KDA
                            </span>
                            <span className="text-lg font-normal tabular-nums tracking-tight text-white sm:text-xl">
                                81/75/32
                            </span>
                        </div>
                    </div>
               
                </section>
          

                {/* Kanan: Map List — teks di kanan gambar; pink menempel kanan card */}
                <section
                    className="tc-enter tc-card-interactive flex min-h-0 flex-col overflow-hidden rounded-[18px] bg-brand-deep pr-0 lg:min-h-[35.25rem]"
                    style={tcStagger(2, 2)}
                >
                    <div className="flex items-center justify-center px-4 pb-2 pt-3 sm:h-[3.7rem] sm:px-5 sm:pt-3">
                        <h2 className="text-[1.35rem] font-extrabold tracking-wide text-white uppercase text-center select-none leading-none">
                            Map List
                        </h2>
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-2.5 pb-4 pl-3 pt-1 sm:gap-[0.6875rem] sm:pb-5 sm:pl-5">
                        {mapRows.map((map) => (
                            <div
                                key={map.name}
                                className="tc-card-interactive flex min-h-[5.25rem] items-stretch gap-2 sm:min-h-[6.4375rem] sm:gap-4"
                            >
                                <div className="relative h-[5.25rem] w-[5.5rem] shrink-0 overflow-hidden rounded-[14px] sm:h-[6.4375rem] sm:w-[9.8125rem] sm:rounded-[18px]">
                            <Image
                                src={map.img}
                                alt={map.name}
                                fill
                                className="object-cover"
                                sizes="160px"
                            />
                                </div>
                                <div className="flex min-w-0 flex-1 flex-col justify-center py-0.5 pr-1 sm:py-1 sm:pr-2">
                                    <p className="truncate text-sm font-bold tracking-tight text-white sm:text-base md:text-lg">
                                        {map.name}
                                    </p>
                                    <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-white/60 sm:mt-1 sm:text-sm md:text-base">
                                        {map.subtitle}
                                    </p>
                                </div>
                                <div className="flex w-[3.75rem] shrink-0 flex-col items-center justify-center gap-0.5 rounded-l-[12px] bg-brand-magenta py-1.5 pl-0.5 pr-0 text-center sm:w-[5.5rem] sm:gap-1 sm:rounded-l-[18px] sm:py-2 sm:pl-1">
                                    <span className="text-lg font-bold text-white sm:text-2xl">
                                        {map.outcome}
                                    </span>
                                    <span className="text-[10px] font-normal tabular-nums leading-tight text-white/95 sm:text-sm">
                                        {map.score}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
         
         
            </div>
  
        </div>
    );
}
