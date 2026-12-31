import { Instrument_Sans, JetBrains_Mono, Literata } from "next/font/google";

export const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "500"],
});

export const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  display: "swap",
});
