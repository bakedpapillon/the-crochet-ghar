import type { Metadata, Viewport } from "next";

import "./scss/globals.scss";
import Header from "@/components/default/header/Header";
import { useFonts } from "./font";

// add <meta name="msapplication-navbutton-color" content="#07070f">

export const metadata: Metadata = {
  title: "The Crochet Ghar | ",
  description:
    "full-stack designer, personal portfolio, Sahil Satpute, projects, front-end developer, react developer, next js developer, ui-ux developer",

  appleWebApp: {
    statusBarStyle: "black",
    capable: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "rgba(0, 0, 0, 1)",
};

export default function RootLayout(props: LayoutProps<"/">) {
  const { children } = props;
  const fontClasses = useFonts();
  return (
    <html lang="en">
      <body className={fontClasses}>
        <Header />
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
