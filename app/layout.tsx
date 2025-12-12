import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    metadataBase: new URL('http://localhost:3000'), // Replace with actual domain in production
    title: {
        default: "AI Tools Catalog",
        template: "%s | AI Tools Catalog",
    },
    description: "Discover the best AI tools for your needs. A curated directory of the latest artificial intelligence software.",
    keywords: ["AI", "Artificial Intelligence", "Tools", "Directory", "ChatGPT", "Midjourney"],
    openGraph: {
        title: "AI Tools Catalog",
        description: "Discover the best AI tools for your needs.",
        url: "http://localhost:3000",
        siteName: "AI Tools Catalog",
        locale: "en_US",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.className} flex flex-col min-h-screen bg-light dark:bg-dark text-slate-900 dark:text-slate-100 transition-colors duration-300`}>
                <Header />
                <main className="flex-grow container mx-auto px-4 py-8">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
