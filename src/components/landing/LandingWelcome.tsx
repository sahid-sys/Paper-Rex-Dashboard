import Image from "next/image";
import Link from "next/link";

export default function LandingWelcome() {
    return (
        <div className="flex h-dvh max-h-dvh flex-col overflow-hidden bg-[#0F0F13] text-white">
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 py-3 text-center sm:px-6 sm:py-4">
                <Image
                    src="/logo.png"
                    alt="Valorant Analytics"
                    width={480}
                    height={480}
                    priority
                    className="h-[clamp(10rem,32vh,18rem)] w-auto sm:h-[clamp(11rem,34vh,19.5rem)] md:h-[clamp(12rem,36vh,21rem)] lg:h-[clamp(12.5rem,38vh,22rem)]"
                />

                <h1 className="mt-4 max-w-2xl text-balance text-xl font-bold leading-tight tracking-tight text-white sm:mt-5 sm:text-2xl md:text-3xl lg:text-4xl">
                    TACTICAL ANALYTICS DASHBOARD
                </h1>

                <p className="mt-2 text-xs font-bold uppercase leading-tight tracking-[0.1em] text-gray-400 sm:text-sm md:text-base">
                    VCT MASTERS TORONTO 2025
                </p>

                <Link
                    href="/match-overview"
                    className="mt-6 inline-flex h-11 min-w-[12rem] items-center justify-center rounded-[14px] bg-brand-deep px-8 text-sm font-bold text-white shadow-md shadow-black/30 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F13] sm:mt-7 sm:h-12 sm:min-w-[13rem] md:text-base"
                >
                    ENTER SYSTEM
                </Link>
            </div>

            <footer className="shrink-0 px-4 pb-3 pt-1 sm:px-6 sm:pb-4">
                <p className="text-center text-[0.7rem] font-bold uppercase leading-tight tracking-[0.18em] text-amber-200/40 sm:text-xs md:text-sm">
                    Authorized Personnel Only
                </p>

                <div className="mx-auto mt-2.5 flex justify-center sm:mt-3">
                    <Image
                        src="/partner-logos.png"
                        alt="Mitra: Red Bull, Pulsar, ZOWIE, HyperX, Secretlab"
                        width={505}
                        height={98}
                        className="h-7 w-auto max-w-[min(92vw,22rem)] object-contain object-center opacity-90 sm:h-8 sm:max-w-[26rem] md:h-9 md:max-w-[30rem]"
                    />
                </div>
            </footer>
        </div>
    );
}
