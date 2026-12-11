import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { Toaster } from "sonner";
import Chatbot from "@/components/chatbot";

// Fonts are bundled locally so builds never depend on reaching Google Fonts.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-sans-family",
  display: "swap",
});
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  variable: "--font-display-family",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Vyora · AI Career Coach",
    template: "%s · Vyora",
  },
  description:
    "Vyora is your AI career strategist: build ATS-ready resumes, write tailored cover letters, practise interviews and track every application, all in one place.",
  applicationName: "Vyora",
  openGraph: {
    title: "Vyora · AI Career Coach",
    description: "Plan your next career move with AI-powered resumes, cover letters, interview prep and industry insights.",
    siteName: "Vyora",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0a0b14",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
        variables: {
          colorPrimary: "#6d4aff",
          colorBackground: "#11131f",
          colorInputBackground: "#1a1d2e",
          colorText: "#eceef8",
          borderRadius: "0.75rem",
        },
      }}
    >
      <html lang="en" className="dark" suppressHydrationWarning>
        <body className={`${inter.variable} ${jakarta.variable} font-sans`} suppressHydrationWarning>
          <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" disableTransitionOnChange>
            <Header />
            <main className="min-h-screen pt-16">{children}</main>
            <Toaster richColors theme="dark" />
            <Chatbot />
            <Footer />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
