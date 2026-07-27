"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Coffee, Wallet, Check } from "lucide-react"

export function SupportSection() {
  const [copied, setCopied] = useState(false)
  
  // Ganti dengan alamat dompet asli atau ENS Anda (dimulai dengan 0x...)
  const donationAddress = "0x0dD637498f83856Aa577335969bEc64588F1Fb59"

  const copyToClipboard = () => {
    navigator.clipboard.writeText(donationAddress)
    setCopied(true)
    // Teks kembali normal setelah 2 detik
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="support" className="py-24 overflow-hidden">
      <div className="container mx-auto max-w-4xl px-4 text-center space-y-10 relative">
        
        <div className="space-y-4 relative z-10">
          <h2 className="text-3xl font-bold tracking-tight">Dukung Proyek Ini</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Jika Anda menyukai pengalaman menggunakan TsunderePay, pertimbangkan untuk memberikan dukungan agar developer bisa terus membeli kopi dan membayar gas fee.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
          
          {/* Tombol Web2 (Trakteer) */}
          <div className="group relative inline-block">
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 bg-primary/10 border border-primary/20 text-primary text-xs italic font-medium py-2 px-4 rounded-xl whitespace-nowrap pointer-events-none">
              "B-bukan berarti aku butuh uangmu ya!"
            </div>
            <Button 
              size="lg" 
              className="h-12 px-8 font-medium transition-transform active:scale-95 group-hover:shadow-[0_0_20px_rgba(var(--primary),0.3)] cursor-pointer w-full sm:w-auto"
              onClick={() => window.open("https://trakteer.id/arxycth/tip", "_blank")}
            >
              <Coffee className="w-4 h-4 mr-2" />
              Traktir via Trakteer
            </Button>
          </div>

          {/* Tombol Web3 (Crypto Address) */}
          <div className="group relative inline-block">
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs italic font-medium py-2 px-4 rounded-xl whitespace-nowrap pointer-events-none">
              "K-kalau mau kirim token juga boleh..."
            </div>
            <Button 
              size="lg" 
              variant="outline"
              className="h-12 px-8 font-medium transition-transform active:scale-95 hover:border-emerald-500/50 hover:bg-emerald-500/5 cursor-pointer w-full sm:w-auto"
              onClick={copyToClipboard}
            >
              <Wallet className="w-4 h-4 mr-2 text-emerald-500" />
              {copied ? (
                <span className="flex items-center text-emerald-600 dark:text-emerald-400">
                  <Check className="w-4 h-4 mr-2" /> Alamat EVM Disalin!
                </span>
              ) : (
                <span>Dukung via Crypto (EVM)</span>
              )}
            </Button>
          </div>

        </div>
      </div>
    </section>
  )
}