import {
  Anek_Devanagari,
  Geist,
  Geist_Mono,
  Lato,
  Roboto,
} from "next/font/google";
import localFont from "next/font/local";

const lato = Lato({
  weight: ["100", "300", "400", "700", "900"],
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});

const anek_devanagari = Anek_Devanagari({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  subsets: ["devanagari"],
  style: ["normal"],
  variable: "--font-anek-devanagari",
  display: "swap",
});

const jungleGiantScript = localFont({
  src: "./fonts/JungleGiantScript.otf",
  variable: "--font-jungle-giant-script",
  display: "swap",
});

const crochet = localFont({
  src: "./fonts/crochet.otf",
  variable: "--font-crochet",
  display: "swap",
});

const hapshaSophiaScript = localFont({
  src: "./fonts/hapshaSophiaScript.ttf",
  variable: "--font-hapsha-sophia-script",
  display: "swap",
});

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "600", "700", "800", "900"], // all weights
  subsets: ["latin"],
  variable: "--font-roboto",
});

const geistMono = Geist_Mono({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const geist = Geist({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-geist",
});

export function useFonts() {
  const fonts = [
    geistMono.variable,
    geist.variable,
    roboto.variable,
    anek_devanagari.variable,
    lato.variable,
    jungleGiantScript.variable,
    crochet.variable,
    hapshaSophiaScript.variable,
  ];

  return fonts.join(" ");
}
