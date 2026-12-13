import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import type { Viewport } from "next";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://geo.justinn.dev"),
    applicationName: "Geo Invaders",
    title: "Geo Invaders",
    description: "An interactive map for the game Flash Invaders",
    manifest: "/manifest.webmanifest",
    appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: "Geo Invaders",
    },
    formatDetection: {
        telephone: false,
    },
    keywords: [
        "Geo Invaders",
        "Flash Invaders",
        "interactive map",
        "street art",
        "game",
        "map",
    ],
    authors: [{ name: "TheBestDeveloper" }],
    openGraph: {
        title: "Geo Invaders",
        description: "An interactive map for the game Flash Invaders",
        url: "https://geo.justinn.dev/",
        siteName: "Geo Invaders",
        images: [
            {
                url: "https://geo.justinn.dev/icon.png",
                width: 1200,
                height: 630,
                alt: "Geo Invaders Map",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Geo Invaders",
        description: "An interactive map for the game Flash Invaders",
        images: ["https://geo.justinn.dev/icon.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
        },
    },
    icons: {
        icon: "/icon.png",
        apple: "/apple-touch-icon.png",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: "#0b1220",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
                suppressHydrationWarning
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
