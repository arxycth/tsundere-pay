"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, CircleDashed, Clock, Construction, Mic } from "lucide-react"

export function RoadmapSection() {
  const [activeComplain, setActiveComplain] = useState<string | null>(null)
  const [complainTimeout, setComplainTimeout] = useState<NodeJS.Timeout | null>(null)

  const tsundereComplains = [
    "I-itu belum jadi, baka! Jangan diklik!",
    "Sabar sedikit kenapa sih?! Memangnya aku robot?!",
    "Hee? Mau pakai fitur itu? Bayar gas fee lebih dulu sini!",
    "Jangan sentuh-sentuh! Nanti kode-nya makin error tau!",
    "Developer-nya lagi malas! Jangan tekan aku terus!"
  ]

  const handlePlannedClick = () => {
    if (complainTimeout) clearTimeout(complainTimeout)
    
    const randomComplain = tsundereComplains[Math.floor(Math.random() * tsundereComplains.length)]
    setActiveComplain(randomComplain)
    
    const timeout = setTimeout(() => {
      setActiveComplain(null)
    }, 3000)
    
    setComplainTimeout(timeout)
  }

  return (
    <section id="roadmap" className="py-24 relative">
      <div className="container mx-auto max-w-5xl px-4 space-y-16">
        
        <div className="text-center space-y-6 relative">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Roadmap & Progress</h2>
            <p className="text-muted-foreground md:text-lg">Perjalanan dan rencana pengembangan TsunderePay.</p>
          </div>

          {/* PROGRESS BARS CONTAINER */}
          <div className="max-w-xl mx-auto space-y-8 mt-8 p-6 md:p-8 rounded-2xl bg-background/40 backdrop-blur-md border border-border/40 shadow-sm">
            
            {/* App Development Progress (55%) */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-semibold px-1">
                <span className="text-primary">System Development (5 dari 9 Fitur)</span>
                <span className="text-muted-foreground">55%</span>
              </div>
              <div className="h-3.5 w-full bg-muted/50 rounded-full overflow-hidden border border-border/50">
                <div className="h-full bg-primary/80 w-[55%] rounded-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_25%,rgba(255,255,255,0.2)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.2)_75%,rgba(255,255,255,0.2)_100%)] bg-size-[16px_16px] animate-[progress_1s_linear_infinite]" />
                </div>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground italic pt-1 text-left">
                <span className="text-primary font-medium">Tsundere says:</span> "Baru 55%?! Berani-beraninya kamu bersantai padahal pekerjaannya baru setengah jalan! Cepat selesaikan sisanya, baka!"
              </p>
            </div>

            {/* Voice-Over Progress (0/167) */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-semibold px-1">
                <span className="flex items-center gap-1.5 text-foreground">
                  <Mic className="w-4 h-4 text-primary" />
                  Voice-Over (Full Dub)
                </span>
                <span className="text-destructive font-bold">0 / 167 (0%)</span>
              </div>
              <div className="h-3.5 w-full bg-muted/50 rounded-full overflow-hidden border border-border/50">
                <div className="h-full bg-accent/80 w-[0%] rounded-full" />
              </div>
              <p className="text-xs md:text-sm text-destructive/90 font-medium italic pt-1 text-left border-l-2 border-destructive/40 pl-3 leading-relaxed">
                "Kamu menulis 167 baris dialog dan belum memasukkan SATU PUN suaraku?! Terus aku disuruh bisu terus?! Dasar pemalas!"
              </p>
            </div>

          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative mt-12">
          {/* Global Floating Alert */}
          <div 
            className={`absolute -top-14 left-1/2 -translate-x-1/2 z-50 bg-destructive/10 border border-destructive/30 text-destructive text-base font-semibold py-2.5 px-6 rounded-xl whitespace-nowrap shadow-lg backdrop-blur-md transition-all duration-300 pointer-events-none ${
              activeComplain ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
            }`}
          >
            💢 {activeComplain}
          </div>

          {/* Completed Block */}
          <div className="group relative">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-semibold py-2 px-4 rounded-xl whitespace-nowrap pointer-events-none z-10">
              "Hmph, anggap saja ini hasil kerja kerasku."
            </div>
            
            <Card className="bg-emerald-500/5 backdrop-blur-md border-emerald-500/20 transition-all duration-300 group-hover:border-emerald-500/50 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.1)] relative z-0 h-full">
              <CardHeader>
                <CardTitle className="text-emerald-600 dark:text-emerald-400 flex items-center gap-2 text-xl">
                  <Clock className="w-6 h-6" />
                  Completed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-5 text-base text-muted-foreground">
                  {[
                    "Wallet Connect Integration", 
                    "Multi-Chain Support", 
                    "ENS Resolution", 
                    "Native Coin Transfer", 
                    "Dynamic Dialogue System (167 Lines)"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 group/item">
                      <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0 transition-transform group-hover/item:scale-110" />
                      <span className="font-medium group-hover/item:text-foreground transition-colors mt-0.5">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          
          {/* Planned Block (Interactive) */}
          <div className="group relative">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 bg-muted border border-border text-foreground text-sm font-semibold py-2 px-4 rounded-xl whitespace-nowrap pointer-events-none z-10">
              "Coba saja klik kalau berani..."
            </div>
            
            <Card className="bg-background/40 backdrop-blur-md border-border/40 transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-[0_0_20px_rgba(var(--primary),0.05)] relative z-0 h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Construction className="w-6 h-6 text-muted-foreground" />
                  Planned
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-5 text-base text-muted-foreground">
                  {[
                    "Voice Synthesis Integration (VOICEVOX)",
                    "ERC-20 Token Transfer", 
                    "NFT Showcase in Terminal", 
                    "WalletConnect v2 Support",
                  ].map((item, i) => (
                    <li 
                      key={i} 
                      onClick={handlePlannedClick}
                      className="flex items-start gap-3 opacity-70 hover:opacity-100 cursor-pointer transition-all hover:translate-x-1 hover:text-destructive active:scale-95 group/item"
                    >
                      <CircleDashed className="h-6 w-6 text-muted-foreground shrink-0 transition-colors group-hover/item:text-destructive mt-0.5" />
                      <span className="font-medium select-none">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </section>
  )
}