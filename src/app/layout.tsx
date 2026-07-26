import type { Metadata } from "next"
import { headers } from "next/headers"
import { cookieToInitialState } from "wagmi"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Web3Provider } from "@/components/web3-provider"
import { config } from "@/config/wagmi"
import { Toaster } from "@/components/ui/sonner"

export const metadata: Metadata = {
  metadataBase: new URL("https://tsunderepay.arxy.my.id"), 
  title: "TsunderePay | B-bukan berarti aku peduli!",
  description: "Asisten dompet Web3 yang tsundere. B-bukan berarti dia mau membantumu, baka!",
  icons: {
    icon: "/assets/Char_Emotion_Smug_00205.png",
    apple: "/assets/Char_Emotion_Smug_00205.png",
  },
  openGraph: {
    title: "TsunderePay | Web3 Wallet Assistant",
    description: "Kirim aset kripto ditemani asisten Tsundere. Jangan harap dia ramah padamu!",
    url: "/",
    siteName: "TsunderePay",
    images: [{ url: "/assets/Char_Emotion_Smug_00205.png", width: 800, height: 800, alt: "TsunderePay Assistant" }],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "TsunderePay | Web3 Assistant",
    description: "Kirim aset kripto ditemani asisten Tsundere. Jangan harap dia ramah padamu!",
    images: ["/assets/Char_Emotion_Smug_00205.png"],
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headersList = await headers()
  const cookie = headersList.get("cookie")
  const initialState = cookieToInitialState(config, cookie)

  return (
    <html lang="en" suppressHydrationWarning>
      {/* Hapus variabel geist dari className body */}
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Web3Provider initialState={initialState}>
            {children}
            <Toaster position="top-center" closeButton richColors />
          </Web3Provider>
        </ThemeProvider>
      </body>
    </html>
  )
}