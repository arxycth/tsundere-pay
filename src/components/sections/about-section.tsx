"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  MessageCircleHeart, 
  Sparkles, 
  Code2, 
  UserCircle, 
  Zap, 
  MessageSquareQuote, 
  Mic, 
  Globe, 
  Search 
} from "lucide-react"

const tsundereQuotes = [
  "Developer-nya sadar UI Web3 itu membosankan! Makanya dia memohon padaku untuk meramaikan aplikasi ini. Hmph!",
  "Jangan pikir aku di sini karena mau membantumu ya! Aku cuma kasihan melihat portofolio developer-nya yang sepi.",
  "Apa lihat-lihat?! Baca saja detail teknologinya ke bawah, jangan menatap dialog ini terus!",
  "Hee? Kamu beneran membaca bagian 'About' ini sampai habis? Kurang kerjaan banget...",
  "Klik aku lagi dan aku akan memotong saldo dompetmu! (Bercanda, baka!)"
]

export function AboutSection() {
  const [quoteIndex, setQuoteIndex] = useState(0)

  const handleQuoteClick = () => {
    setQuoteIndex((prev) => (prev + 1) % tsundereQuotes.length)
  }

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      
      {/* Dekorasi Glow Halus */}
      <div className="absolute top-0 right-0 -mr-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-5xl px-4 space-y-20 relative z-10">
        
        <div className="text-center space-y-6">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">About Project</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              TsunderePay adalah antarmuka dompet Web3 eksperimental yang menggabungkan transaksi blockchain dengan interaksi karakter bergaya Tsundere.
            </p>
          </div>
          
          <div 
            onClick={handleQuoteClick}
            className="group mx-auto flex max-w-lg cursor-pointer items-start gap-4 rounded-2xl border border-primary/20 bg-background/40 backdrop-blur-md p-5 transition-all duration-300 hover:bg-primary/5 hover:border-primary/40 hover:-translate-y-1 active:scale-95"
            title="Klik untuk melihat reaksi lain!"
          >
            <MessageCircleHeart className="mt-1 h-7 w-7 text-primary shrink-0 transition-transform group-hover:scale-110 group-active:scale-90" />
            <div className="flex flex-col items-start text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5 group-hover:text-primary/70 transition-colors">Tsundere's Note (Klik Aku!)</span>
              <p className="text-sm md:text-base font-medium italic text-primary/90 transition-all leading-relaxed">
                "{tsundereQuotes[quoteIndex]}"
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="group relative bg-background/40 backdrop-blur-sm border-border/40 hover:border-primary/30 transition-all duration-300 overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-primary/50 group-hover:bg-primary transition-colors" />
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2.5 text-xl">
                <Sparkles className="w-6 h-6 text-primary" />
                Why I Built This
              </CardTitle>
            </CardHeader>
            <CardContent className="text-base text-muted-foreground leading-relaxed">
              Interaksi Web3 seringkali terasa kaku dan teknis. Saya membangun TsunderePay untuk membuktikan bahwa proses transaksi bisa diubah menjadi pengalaman yang interaktif, lucu, dan penuh kepribadian. 
            </CardContent>
          </Card>

          <Card className="group relative bg-background/40 backdrop-blur-sm border-border/40 hover:border-primary/30 transition-all duration-300 overflow-hidden">
            <div className="absolute -right-8 top-7 rotate-45 bg-destructive/10 border border-destructive/20 text-destructive text-xs font-bold px-10 py-1.5 tracking-wider opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              MASTER BAKA!
            </div>
            <div className="absolute top-0 right-0 w-1.5 h-full bg-accent/50 group-hover:bg-accent transition-colors" />
            
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2.5 text-xl">
                <UserCircle className="w-6 h-6 text-accent" />
                Developer
              </CardTitle>
            </CardHeader>
            <CardContent className="text-base text-muted-foreground space-y-4">
              <p className="text-foreground font-semibold border-b border-border/50 pb-2 inline-block">Dimas Adiluhur Panggarbesi</p>
              <p className="leading-relaxed">Mahasiswa Teknik Informatika UIN Jakarta, Full-stack Web Developer.</p>
              <p className="leading-relaxed">Fokus membangun antarmuka modern dan integrasi sistem backend/blockchain yang mulus.</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-12 bg-background/40 backdrop-blur-sm border border-border/40 rounded-3xl p-6 md:p-10">
          <div className="space-y-8">
            <h3 className="flex items-center gap-2.5 text-xl font-bold border-b border-border pb-3">
              <Zap className="w-6 h-6 text-yellow-500" />
              Key Features
            </h3>
            <ul className="space-y-6 text-base text-muted-foreground">
              <li className="flex gap-4 items-start transition-transform hover:translate-x-2 hover:text-foreground cursor-default group/feature">
                <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <MessageSquareQuote className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="font-semibold text-foreground block mb-0.5">Dynamic Dialogue (167 RNG Scripts)</span>
                  <span className="text-sm leading-relaxed">Reaksi karakter selalu berubah tergantung aksimu.</span>
                </div>
              </li>
              <li className="flex gap-4 items-start transition-transform hover:translate-x-2 hover:text-foreground cursor-default group/feature">
                <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Mic className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="font-semibold text-foreground block mb-0.5">Voice Ready</span>
                  <span className="text-sm leading-relaxed">Integrasi sintesis suara menggunakan VOICEVOX.</span>
                </div>
              </li>
              <li className="flex gap-4 items-start transition-transform hover:translate-x-2 hover:text-foreground cursor-default group/feature">
                <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Globe className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="font-semibold text-foreground block mb-0.5">Multi-Chain Support</span>
                  <span className="text-sm leading-relaxed">Deteksi jaringan pintar dan auto-switch network.</span>
                </div>
              </li>
              <li className="flex gap-4 items-start transition-transform hover:translate-x-2 hover:text-foreground cursor-default group/feature">
                <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Search className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="font-semibold text-foreground block mb-0.5">Auto-Resolve ENS Domain</span>
                  <span className="text-sm leading-relaxed">Ketik nama .eth dan biarkan sistem mencari alamatnya.</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h3 className="flex items-center gap-2.5 text-xl font-bold border-b border-border pb-3">
              <Code2 className="w-6 h-6 text-blue-500" />
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-3">
              {["Next.js", "React", "TypeScript", "Wagmi", "Viem", "Tailwind CSS", "Framer Motion", "Base UI", "Lucide"].map((tech) => (
                <Badge 
                  key={tech} 
                  variant="secondary" 
                  className="px-3.5 py-1.5 text-sm font-medium hover:bg-primary hover:text-primary-foreground cursor-default transition-all hover:scale-105"
                >
                  {tech}
                </Badge>
              ))}
            </div>
            
            <div className="mt-8 border-l-4 border-primary/30 pl-4 py-1">
              <p className="text-sm text-muted-foreground italic leading-relaxed">
                <span className="text-primary font-semibold">Tsundere says:</span> "Dia pakai TypeScript supaya tidak sering menangis saat terkena error type. Dasar pemula, fufufu~"
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}