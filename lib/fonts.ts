import localFont from "next/font/local";

/*
 * Self-hosted font definitions (app/fonts/*.woff2, latin subset, variable
 * weight). Loaded via next/font/local rather than next/font/google so dev
 * never depends on reaching fonts.googleapis.com — a failed fetch there
 * silently falls back to system sans until the dev server restarts.
 *
 * Defined once here and imported wherever needed, so each font is hosted
 * as a single instance.
 */

// Display / headings only — weight 700, tight tracking applied via utility classes.
export const archivo = localFont({
  src: "../app/fonts/Archivo-Variable.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
});

// UI / labels / summaries / nav / card text — the default body sans.
export const inter = localFont({
  src: "../app/fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

// Long-form article body inside MDX only. `preload: false` avoids
// preloading this font on routes that don't render it.
export const newsreader = localFont({
  src: [
    { path: "../app/fonts/Newsreader-Variable.woff2", weight: "200 800", style: "normal" },
    { path: "../app/fonts/Newsreader-Italic-Variable.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  preload: false,
});

// Meta / labels / tags — uppercase, wide tracking, 11-12px via utility classes.
// Also used directly via `.className` for the ~uijincho mark, nav logo, and
// /work heading.
export const jetbrainsMono = localFont({
  src: "../app/fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});
