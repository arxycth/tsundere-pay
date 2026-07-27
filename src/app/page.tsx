"use client"

import { TsundereTerminal } from "@/components/tsundere-terminal"
import { ThemeToggle } from "@/components/theme-toggle"
import { WalletCards } from "lucide-react"
import FloatingSupportButton from "@/components/floatingSupportButton"
import { GithubIcon } from "@/components/brand-icons"

// Import Seksi-Seksi (Sections)
import { AboutSection } from "@/components/sections/about-section"
import { RoadmapSection } from "@/components/sections/roadmap-section"
import { FaqSection } from "@/components/sections/faq-section"
import { SupportSection } from "@/components/sections/support-section"
import { SiteFooter } from "@/components/layout/site-footer"
import { CharacterSection } from "@/components/sections/character-section"

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/30">
      
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none h-full w-full bg-[linear-gradient(to_right,#80808033_1px,transparent_1px),linear-gradient(to_bottom,#80808033_1px,transparent_1px)] bg-size-[32px_32px]" />

      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-3 cursor-pointer transition-opacity hover:opacity-80">
            <WalletCards className="w-7 h-7 text-primary" />
            <span className="font-bold text-xl tracking-tight text-primary">TsunderePay</span>
          </div>
          
          {/* Navigasi Utama */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#character" className="hover:text-primary transition-colors">Character</a>
            <a href="#roadmap" className="hover:text-primary transition-colors">Roadmap</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-4">
            {/* Tautan GitHub */}
            <a href="https://github.com/arxycth/tsundere-pay" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" title="GitHub Repository">
              <GithubIcon className="w-5 h-5" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* HERO / TERMINAL */}
      <main id="home" className="flex-1 flex flex-col items-center justify-center p-4 md:p-12 min-h-[calc(100vh-4rem)]">
        <div className="w-full max-w-5xl relative group mt-8">
          <div className="absolute -inset-1 bg-linear-to-r from-primary/40 to-accent/40 rounded-2xl blur-lg opacity-25 group-hover:opacity-45 transition duration-1000" />
          <div className="relative">
            <TsundereTerminal />
          </div>
        </div>
      </main>

      {/* SECTIONS */}
      <AboutSection />
      <CharacterSection />
      <RoadmapSection />
      <FaqSection />
      <SupportSection />

      {/* FLOATING BUTTON & FOOTER */}
      <FloatingSupportButton />
      <SiteFooter />
      
    </div>
  )
}