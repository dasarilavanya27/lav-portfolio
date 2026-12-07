import type { Metadata } from "next";
import localFont from "next/font/local";
import { Outfit } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header";
import PortfolioAssistant from "@/components/PortfolioAssistant";
import { ThemeProvider } from "@/components/ThemeProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { profile } from "@/data/data";

const jetBrainsMono = localFont({
	src: "../../public/fonts/JetBrains_Mono/JetBrainsMono-VariableFont_wght.ttf",
	variable: "--ifm-font-family-monospace",
	weight: "100 200 300 400 500 600 700 800",
});

const outfit = Outfit({
	subsets: ["latin"],
	variable: "--ifm-font-family-base",
	weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: {
        default: `${profile.name} | ${profile.title}`,
        template: `%s | ${profile.name}`,
    },
    description: profile.summary,
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
        title: `${profile.name} | ${profile.title}`,
        description: profile.summary,
        siteName: `${profile.name} Portfolio`,
        images: [{ url: "/lavanya-profile.png", alt: profile.name }],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: `${profile.name} | ${profile.title}`,
        description: profile.summary,
        images: ["/lavanya-profile.png"],
    },
    keywords: [profile.name, profile.title, "Full Stack Developer", "Next.js"],
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
						try {
							if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
							document.documentElement.classList.add('dark')
							} else {
							document.documentElement.classList.remove('dark')
							}
						} catch (_) {}
						`,
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Person",
                            name: profile.name,
                            jobTitle: profile.title,
                            sameAs: [profile.linkedin, profile.leetcode],
                        }),
                    }}
                />
            </head>
            <body
                className={`${jetBrainsMono.variable} ${outfit.variable} antialiased`}
            >
                <ThemeProvider>
                    <ScrollProgress />
                    <Header />
                    <main className="flex-grow pt-[var(--ifm-navbar-height)]">
                        {children}
                    </main>
                    <PortfolioAssistant />
                </ThemeProvider>
                <SpeedInsights />
                <Analytics />
            </body>
        </html>
    );
}
