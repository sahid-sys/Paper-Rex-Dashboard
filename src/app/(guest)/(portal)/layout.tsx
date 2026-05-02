"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import ApplicationLogo from "@/components/ApplicationLogo";

const nav = [
    { label: "Match Overview", href: "/match-overview" },
    { label: "Map Strategy", href: "/map-strategy" },
    { label: "Economy Overview", href: "/economy-overview" },
    { label: "Team Composition", href: "/team-composition" },
];

function PortalNavDropdown({ pathname }: { pathname: string }) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    const close = useCallback(() => setOpen(false), []);

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (e: PointerEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) close();
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKey);
        };
    }, [open, close]);

    return (
        <div className="relative shrink-0" ref={rootRef}>
            <button
                type="button"
                aria-expanded={open}
                aria-haspopup="menu"
                aria-controls="portal-nav-menu"
                id="portal-nav-trigger"
                className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10 sm:px-4 sm:py-2.5"
                onClick={() => setOpen((o) => !o)}
            >
                Navigasi
                <svg
                    className={`h-4 w-4 shrink-0 text-gray-300 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                >
                    <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>
            {open ? (
                <div
                    id="portal-nav-menu"
                    role="menu"
                    aria-labelledby="portal-nav-trigger"
                    className="absolute right-0 top-[calc(100%+0.5rem)] z-[60] min-w-[min(17rem,calc(100vw-2rem))] rounded-xl border border-white/10 bg-brand-deep/98 py-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl"
                >
                    {nav.map((item) => {
                        const active = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                role="menuitem"
                                className={`block px-4 py-2.5 text-sm font-semibold transition-colors sm:py-3 ${
                                    active
                                        ? "bg-brand-magenta/15 text-brand-magenta"
                                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                                }`}
                                onClick={close}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>
            ) : null}
        </div>
    );
}

export default function PortalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-white/5 bg-brand-deep/95 backdrop-blur-xl">
                <div className="mx-auto flex min-w-0 max-w-7xl flex-row items-center justify-between gap-3 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4">
                    <Link
                        href="/"
                        className="group flex min-w-0 shrink-0 items-center gap-2 sm:gap-3"
                        title="Kembali ke beranda"
                    >
                        <ApplicationLogo className="h-8 w-auto shrink-0 transition-transform group-hover:scale-110 sm:h-10" />
                    </Link>

                    <nav
                        className="ml-auto hidden items-center gap-6 lg:flex"
                        aria-label="Portal"
                    >
                        {nav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`whitespace-nowrap py-2 text-sm font-semibold tracking-normal transition-colors ${
                                    pathname === item.href
                                        ? "text-brand-magenta"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="ml-auto shrink-0 lg:hidden">
                        <PortalNavDropdown pathname={pathname} />
                    </div>
                </div>
            </header>
            <main className="mx-auto min-w-0 max-w-7xl px-3 py-8 sm:px-6 sm:py-12">
                {children}
            </main>
        </>
    );
}
