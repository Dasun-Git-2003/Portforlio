import type { Metadata } from "next";
import {
  Outfit,
  Inter,
  Unbounded,
  Great_Vibes,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ServiceWorkerCleanup from "@/components/ServiceWorkerCleanup";
import { ThemeProvider } from "@/components/ThemeProvider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  weight: ["700", "800", "900"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-signature",
  weight: ["400"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dasun Dilshan | AI/ML Engineer & Data Scientist",
  description: "Professional portfolio of Dasun Dilshan, an AI & Machine Learning undergraduate specializing in Agentic AI, Generative AI, Computer Vision, Data Science, and full-stack software engineering.",
  keywords: ["Dasun Dilshan", "Data Scientist", "AI Engineer", "Machine Learning", "Agentic AI", "Software Developer", "SLIIT", "Portfolio"],
  authors: [{ name: "Dasun Dilshan" }],
  openGraph: {
    title: "Dasun Dilshan | AI/ML & Data Science Portfolio",
    description: "Intelligent systems, Agentic AI, predictive models, and scalable full-stack applications.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${unbounded.variable} ${greatVibes.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans h-full antialiased dark`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body className="min-h-full flex flex-col text-slate-100 font-sans selection:bg-purple-500/30 selection:text-purple-200">
        <ThemeProvider>
          <ServiceWorkerCleanup />
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

