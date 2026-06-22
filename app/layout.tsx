import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-playfair",
  weight: ["400", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elegance-events.example"),
  title: {
    default: "Wedding Events | Luxury Wedding Editorial",
    template: "%s | Wedding Events",
  },
  description:
    "Quiet luxury wedding and event planning with editorial minimalism, destination celebrations, and deeply personal ceremonies.",
  openGraph: {
    title: "Wedding Events",
    description:
      "Quiet luxury wedding and event planning with editorial minimalism, destination celebrations, and deeply personal ceremonies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${playfair.variable} ${montserrat.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(()=>{try{const k='elegance-theme';const s=localStorage.getItem(k);const t=s==='light'||s==='dark'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;}catch{}})();",
          }}
        />
        {children}
      </body>
    </html>
  );
}
