import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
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

export const metadata: Metadata = {
  title: "Dasun Dilshan Weerarathna | Data Scientist & AI/ML Engineer",
  description: "Professional portfolio of Dasun Dilshan Weerarathna, an aspiring Data Scientist, AI/ML Engineer, and Full-Stack Developer specializing in building intelligent systems, predictive models, and scalable applications.",
  keywords: ["Dasun Dilshan Weerarathna", "Data Scientist", "AI Engineer", "Machine Learning", "Software Developer", "SLIIT Data Science", "Portfolio"],
  authors: [{ name: "Dasun Dilshan Weerarathna" }],
  openGraph: {
    title: "Dasun Dilshan Weerarathna | Data Science & AI Portfolio",
    description: "Intelligent systems, predictive models, and scalable full-stack applications.",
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
      className={`${outfit.variable} ${inter.variable} font-sans h-full antialiased dark`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body className="min-h-full flex flex-col text-slate-100 font-sans selection:bg-purple-500/30 selection:text-purple-200">
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

