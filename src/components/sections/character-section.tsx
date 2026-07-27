"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, HeartCrack, Sparkles, AlertCircle, Eye, Layers, ShieldCheck } from "lucide-react"

export function CharacterSection() {
  const [activeTab, setActiveTab] = useState<"pose" | "sheet">("pose")
  const [isHovered, setIsHovered] = useState(false)
  const [pokeIndex, setPokeIndex] = useState(0)

  // Daftar omelan bertahap (tidak ngeloop, kalimat terakhir spesial)
  const tsundereReactions = [
    { text: "C-coba saja sentuh kalau berani!", isSpecial: false },
    { text: "Apa sentuh-sentuh?! Mau ku potong gas fee-mu, baka?!", isSpecial: false },
    { text: "Jangan mentang-mentang aku pakai baju hitam terus kamu colek-colek ya!", isSpecial: false },
    { text: "Berhenti mengklikku, Master Baka! Lanjutkan saja kerjamu!", isSpecial: false },
    { text: "Hih! Tangannya usil banget sih?! Cari kerjaan sana!", isSpecial: false },
    { text: "T-terserah kamu deh... Aku diam bukan berarti suka ya! (B-baka...)", isSpecial: true } // Kalimat terakhir dengan warna spesial
  ]

  const handlePoke = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsHovered(true)
    
    // Increment indeks bertahap tanpa looping (berhenti di elemen terakhir)
    setPokeIndex((prev) => {
      if (prev < tsundereReactions.length - 1) {
        return prev + 1
      }
      return prev // Tetap di kalimat terakhir jika sudah habis
    })
  }

  const handleMouseLeaveCard = () => {
    setIsHovered(false)
    setPokeIndex(0) // Reset kembali ke awal hanya saat kursor keluar dari area kartu
  }

  const currentReaction = tsundereReactions[pokeIndex]

  return (
    <section id="character" className="py-24 relative overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-5xl px-4 relative z-10 space-y-12">
        
        {/* Header & Mode Switcher (Game UI Style) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Character Studio</h2>
            <p className="text-muted-foreground text-sm md:text-base">Inspeksi aset visual dan kepribadian asisten terminal Anda.</p>
          </div>

          {/* Interactive Mode Switcher */}
          <div className="flex items-center gap-1 bg-background/60 backdrop-blur-md p-1.5 rounded-2xl border border-border/40 shadow-sm">
            <button
              onClick={() => setActiveTab("pose")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "pose"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Full Pose
            </button>
            <button
              onClick={() => setActiveTab("sheet")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "sheet"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Multi-Angle Sheet
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid md:grid-cols-12 gap-8 items-center">
          
          {/* VISUAL SHOWCASE (Left: 6 Cols) */}
          <div className="md:col-span-6 flex flex-col items-center justify-center relative">
            
            {/* Interactive Alert Tooltip (Warna berubah khusus di kalimat terakhir) */}
            <div className={`absolute -top-6 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-md border px-4 py-2 rounded-xl text-xs font-semibold shadow-lg transition-all duration-300 z-30 whitespace-nowrap text-center pointer-events-none ${
              currentReaction.isSpecial 
                ? 'border-primary/50 text-primary bg-primary/10' 
                : 'border-destructive/40 text-destructive'
            } ${isHovered ? 'opacity-100 -translate-y-2 scale-100' : 'opacity-0 translate-y-0 scale-95'}`}>
              {currentReaction.isSpecial ? '✨ ' : '💢 '} {currentReaction.text}
            </div>

            <div 
              onMouseLeave={handleMouseLeaveCard}
              className="w-full relative group rounded-3xl bg-background/40 backdrop-blur-md border border-border/40 p-6 flex flex-col items-center justify-center min-h-[480px] md:min-h-[540px] overflow-hidden shadow-sm"
            >
              
              {/* Background Frame Glow */}
              <div className="absolute inset-0 bg-linear-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

              {/* TAB 1: FULL POSE */}
              {activeTab === "pose" && (
                <div 
                  onClick={handlePoke}
                  onMouseEnter={()=>setIsHovered(true)}
                  className="relative w-full h-[420px] md:h-[480px] cursor-pointer transition-transform duration-500 group-hover:scale-105 active:scale-95 flex items-center justify-center"
                  title="Klik karakternya!"
                >
                  <Image 
                    src="/assets/Char_Pose_4_00245.png" 
                    alt="Tsundere Full Body Pose" 
                    fill
                    className="object-contain object-center drop-shadow-[0_20px_30px_rgba(0,0,0,0.3)]"
                    priority
                  />
                  <div className="absolute bottom-2 flex items-center gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full border border-border/40 text-[10px] font-medium uppercase tracking-wider">
                    <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                    Klik Karakter Terus
                  </div>
                </div>
              )}

              {/* TAB 2: REFERENCE SHEET */}
              {activeTab === "sheet" && (
                <div className="relative w-full h-[380px] md:h-[420px] flex items-center justify-center transition-all duration-500 animate-in fade-in zoom-in-95">
                  <Image 
                    src="/assets/Char_00283.png" 
                    alt="Character Reference Angles" 
                    fill
                    className="object-contain object-center drop-shadow-xl rounded-xl"
                    priority
                  />
                </div>
              )}

              {/* Footer info inside frame */}
              <div className="w-full mt-4 pt-4 border-t border-border/20 flex justify-between items-center text-xs text-muted-foreground">
                <span className="flex items-center gap-1 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Asset Verified
                </span>
                <span className="italic">"Nekomimi Type - Black Dress Edition"</span>
              </div>

            </div>
          </div>

          {/* CHARACTER PROFILE & LIKES/DISLIKES (Right: 6 Cols) */}
          <div className="md:col-span-6 space-y-6">
            <Card className="bg-background/40 backdrop-blur-md border-border/40 shadow-sm">
              <CardHeader className="border-b border-border/20 pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">Tsundere-chan</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">Web3 Terminal Assistant & Companion</p>
                  </div>
                  <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                    Active v1.0
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                
                {/* Likes / Dislikes Grid */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Heart className="w-4 h-4 text-emerald-500" /> Disukai
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-6 list-disc marker:text-emerald-500/50">
                      <li>Transaksi sukses</li>
                      <li>Gas fee murah</li>
                      <li>Dipuji (meski gengsi)</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <HeartCrack className="w-4 h-4 text-destructive" /> Dibenci
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1.5 pl-6 list-disc marker:text-destructive/50">
                      <li>Alamat wallet salah</li>
                      <li>User yang AFK lama</li>
                      <li>Dompet kosong</li>
                    </ul>
                  </div>
                </div>

                {/* Quote Box */}
                <div className="bg-primary/5 border border-primary/10 rounded-2xl p-5 relative">
                  <AlertCircle className="w-4 h-4 text-primary absolute top-5 left-5" />
                  <p className="text-sm text-muted-foreground italic pl-7 leading-relaxed">
                    "Tugasku hanya memastikan transaksimu masuk ke blockchain. Kalau aku kebetulan mengingatkanmu soal saldo yang menipis, i-itu murni kebetulan saja! Jangan GR!"
                  </p>
                </div>

              </CardContent>
            </Card>
          </div>

        </div>

      </div>
    </section>
  )
}