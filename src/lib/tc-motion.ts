import type { CSSProperties } from "react";

/** Delay masuk bergelombang (baris × kolom). */
export function tcStagger(row: number, col: number): CSSProperties {
    return { "--tc-delay": `${row * 92 + col * 48}ms` } as CSSProperties;
}

/** Delay absolut dalam ms (judul, blok tunggal). */
export function tcDelay(ms: number): CSSProperties {
    return { "--tc-delay": `${ms}ms` } as CSSProperties;
}
