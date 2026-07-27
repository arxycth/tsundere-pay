"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ShieldCheck, MessageCircleHeart, Code2, Sparkles } from "lucide-react"

export function FaqSection() {
  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-3xl px-4 relative z-10 space-y-16">
        
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">FAQ</h2>
          <p className="text-muted-foreground md:text-lg">Jawaban untuk pertanyaan yang mungkin (atau tidak ingin) Anda tanyakan.</p>
        </div>

        <div className="space-y-10">
          
          {/* CATEGORY 1: SECURITY & WALLET */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground/80 border-b border-border/50 pb-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              General, Network & Security
            </h3>
            <Accordion className="w-full space-y-3">
              <AccordionItem value="item-1" className="bg-background/40 backdrop-blur-md border border-border/60 rounded-xl px-5 transition-colors hover:border-primary/40">
                <AccordionTrigger className="hover:text-primary text-left font-semibold">
                  Apa itu TsunderePay dan apakah ini dompet sungguhan?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-5 space-y-4">
                  <p>TsunderePay adalah antarmuka DApp (Decentralized Application) fungsional yang berjalan di atas blockchain menggunakan ekosistem Wagmi dan Viem. Transaksi yang Anda lakukan melalui terminal ini adalah transaksi nyata jika Anda terhubung ke jaringan Mainnet.</p>
                  <div className="bg-primary/5 rounded-lg p-3 border-l-2 border-primary/50 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-primary/90 italic text-sm">"Ini uang beneran, Baka! Hati-hati kepencet kalau nggak mau miskin mendadak!"</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2" className="bg-background/40 backdrop-blur-md border border-border/60 rounded-xl px-5 transition-colors hover:border-primary/40">
                <AccordionTrigger className="hover:text-primary text-left font-semibold">
                  Apakah private key dan data saya disimpan?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-5 space-y-4">
                  <p>Sama sekali tidak. Aplikasi ini berjalan murni di sisi klien (Client-side). Semua proses penandatanganan (signature) transaksi dan manajemen kunci dieksekusi dengan aman di dalam ekstensi dompet Anda sendiri (seperti MetaMask, Rainbow, dll).</p>
                  <div className="bg-primary/5 rounded-lg p-3 border-l-2 border-primary/50 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-primary/90 italic text-sm">"Ge-geer banget! Aku nggak sudi mengintip isi dompetmu yang isinya sedikit itu!"</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-background/40 backdrop-blur-md border border-border/60 rounded-xl px-5 transition-colors hover:border-primary/40">
                <AccordionTrigger className="hover:text-primary text-left font-semibold">
                  Jaringan (Network) apa saja yang didukung?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-5 space-y-4">
                  <p>TsunderePay mendukung berbagai ekosistem Layer-1 dan Layer-2 populer. Saat ini kami mendukung <b>Ethereum, BSC, Avalanche, Polygon, Optimism, Arbitrum, dan Base</b>. Tersedia juga jaringan Testnet (Sepolia, Amoy, Base Sepolia) untuk keperluan uji coba. Anda dapat beralih jaringan dengan mudah langsung melalui menu <i>dropdown</i> di panel transfer.</p>
                  <div className="bg-primary/5 rounded-lg p-3 border-l-2 border-primary/50 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-primary/90 italic text-sm">"Jaringannya banyak, kan?! Pastikan kamu memilih jaringan yang benar dan punya koin asli (seperti ETH, BNB, atau AVAX) untuk membayar gas fee! Kalau asetmu nyasar, jangan nangis ke aku!"</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-background/40 backdrop-blur-md border border-border/60 rounded-xl px-5 transition-colors hover:border-primary/40">
                <AccordionTrigger className="hover:text-primary text-left font-semibold">
                  Apakah TsunderePay mengambil biaya (Fee) transaksi?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-5 space-y-4">
                  <p>Tidak ada biaya platform sama sekali (0% fee). Anda murni hanya membayar <i>gas fee</i> standar yang diwajibkan oleh jaringan blockchain untuk memproses transaksi Anda.</p>
                  <div className="bg-primary/5 rounded-lg p-3 border-l-2 border-primary/50 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-primary/90 italic text-sm">"Aku tidak mengambil sepeser pun dari uangmu! A-aku kan asisten yang baik... b-bukan berarti aku peduli dengan kondisi keuanganmu lho ya!"</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* CATEGORY 2: CHARACTER & EASTER EGGS */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground/80 border-b border-border/50 pb-2">
              <MessageCircleHeart className="w-5 h-5 text-rose-500" />
              Character & Interactions
            </h3>
            <Accordion className="w-full space-y-3">
              <AccordionItem value="item-5" className="bg-background/40 backdrop-blur-md border border-border/60 rounded-xl px-5 transition-colors hover:border-primary/40">
                <AccordionTrigger className="hover:text-primary text-left font-semibold">
                  Kenapa avatarnya sering marah-marah?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-5 space-y-4">
                  <p>Karakter ini dirancang dengan arsitektur dialog dinamis berbasis RNG (Random Number Generator). Ia memiliki puluhan variasi skrip untuk merespons tindakan Anda, mulai dari transaksi berhasil, saldo kurang, hingga jika Anda membiarkannya diam (AFK) terlalu lama.</p>
                  <div className="bg-primary/5 rounded-lg p-3 border-l-2 border-primary/50 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-primary/90 italic text-sm">"Siapa yang pemarah?! Kamu saja yang ceroboh dan selalu salah ketik alamat!"</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-background/40 backdrop-blur-md border border-border/60 rounded-xl px-5 transition-colors hover:border-primary/40">
                <AccordionTrigger className="hover:text-primary text-left font-semibold">
                  Apakah ada rahasia (Easter Eggs) yang bisa ditemukan?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-5 space-y-4">
                  <p>Tentu saja! Cobalah bereksperimen dengan mengetik nama domain ENS terkenal (misal: vitalik.eth) di kolom penerima, mentransfer aset ke alamat dompet Anda sendiri, menekan tombol MAX berulang kali, atau... mencoba menyentuh avatarnya di Character Studio.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* CATEGORY 3: BEHIND THE SCENES */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground/80 border-b border-border/50 pb-2">
              <Code2 className="w-5 h-5 text-blue-500" />
              Behind The Scenes
            </h3>
            <Accordion className="w-full space-y-3">
              <AccordionItem value="item-7" className="bg-background/40 backdrop-blur-md border border-border/60 rounded-xl px-5 transition-colors hover:border-primary/40">
                <AccordionTrigger className="hover:text-primary text-left font-semibold">
                  Apakah ini sekadar proyek main-main (Joke Project)?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-5 space-y-4">
                  <p>Meskipun dibalut dengan estetika kultur pop dan anime, ini adalah proyek rekayasa perangkat lunak (Software Engineering) yang serius. TsunderePay mengimplementasikan ekosistem Web3 modern (Wagmi/Viem), arsitektur DApp sisi-klien (Client-side) yang optimal, dan desain antarmuka yang sangat responsif.</p>
                  <div className="bg-primary/5 rounded-lg p-3 border-l-2 border-primary/50 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-primary/90 italic text-sm">"Jangan remehkan kode di baliknya! Developer-nya sampai pusing mengatur state Wagmi dan error handling-nya tau! D-dan aku sama sekali tidak kasihan padanya!"</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8" className="bg-background/40 backdrop-blur-md border border-border/60 rounded-xl px-5 transition-colors hover:border-primary/40">
                <AccordionTrigger className="hover:text-primary text-left font-semibold">
                  Apakah saya bisa melihat source code dari proyek ini?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-5 space-y-4">
                  <p>Tentu. Seluruh repositori dari TsunderePay bersifat <i>open-source</i> dan dapat diakses publik. Anda dapat memeriksa struktur kode, integrasi Web3, dan komponen UI yang digunakan melalui tautan GitHub yang tersedia di proyek ini.</p>
                  <div className="bg-primary/5 rounded-lg p-3 border-l-2 border-primary/50 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-primary/90 italic text-sm">"J-jangan terlalu lama menatap struktur kodenya! N-nanti kelihatan kalau developer-nya sering begadang dan banyak komentar yang memalukan di sana!"</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

        </div>
      </div>
    </section>
  )
}