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

const t1_2kg = localFont({
  src: "./fonts/T1Korium-2kg.otf",
  variable: "--font-t1",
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
  src: "./fonts/HapshaSophiaScript.ttf",
  variable: "--font-hapsha-sophia-script",
  display: "swap",
});

const t1_3kg = localFont({
  src: "./fonts/T1Korium-3kg.otf",
  variable: "--font-t1-3kg",
  display: "swap",
});

const t1_4kg = localFont({
  src: "./fonts/T1Korium-4kg.otf",
  variable: "--font-t1-4kg",
  display: "swap",
});

const t1_5kg = localFont({
  src: "./fonts/T1Korium-5kg.otf",
  variable: "--font-t1-5kg",
  display: "swap",
});

const t1_6kg = localFont({
  src: "./fonts/T1Korium-6kg.otf",
  variable: "--font-t1-6kg",
  display: "swap",
});

const reiswar = localFont({
  src: "./fonts/Reiswar.ttf",
  variable: "--font-reiswar",
  display: "swap",
});

const helveticaBold = localFont({
  src: "./fonts/HelveticaNowDisplay-Bold.woff",
  variable: "--font-helvetica-bold",
});

const helveticaLight = localFont({
  src: "./fonts/HelveticaNowDisplay-Light.woff",
  variable: "--font-helvetica-light",
});
const helveticaMedium = localFont({
  src: "./fonts/HelveticaNowDisplay-Medium.woff",
  variable: "--font-helvetica-medium",
});
const helveticaRegular = localFont({
  src: "./fonts/HelveticaNowDisplay-Regular.woff",
  variable: "--font-helvetica-regular",
});
const rische = localFont({
  src: "./fonts/rische.woff",
  variable: "--font-rische",
  weight: "100",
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
    helveticaBold.variable,
    helveticaLight.variable,
    helveticaMedium.variable,
    helveticaRegular.variable,
    geistMono.variable,
    geist.variable,
    rische.variable,
    roboto.variable,
    anek_devanagari.variable,
    t1_2kg.variable,
    t1_3kg.variable,
    t1_4kg.variable,
    t1_5kg.variable,
    t1_6kg.variable,
    reiswar.variable,
    lato.variable,
    jungleGiantScript.variable,
    crochet.variable,
    hapshaSophiaScript.variable,
  ];

  return fonts.join(" ");
}
