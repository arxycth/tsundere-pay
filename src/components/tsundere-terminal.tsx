"use client"

import { useEffect, useMemo, useState, useRef, useCallback } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useAccount, useConnectors } from "wagmi"
import { useTheme } from "next-themes"
import { toast } from "sonner"
import { Copy } from "lucide-react"

import { ConnectScreen } from "./tsundere/connect-screen"
import { TsundereAvatar } from "./tsundere/avatar"
import { TransferForm } from "./tsundere/transfer-form"
import { TsundereEmotion } from "./tsundere/types"
import { tsundereDialogues } from "./tsundere/dialogues"

// --- 1. IMPORT HOOK AUDIO ---
import { useTsundereVoice } from "@/hooks/use-tsundere-voice" // Sesuaikan path jika berbeda

export function TsundereTerminal() {
  const { isConnected, address, chain } = useAccount()
  const connectors = useConnectors()
  
  const { theme, systemTheme } = useTheme()
  const isInitialThemeRender = useRef(true)

  const [isMounted, setIsMounted] = useState(false)
  const [isWalletScanDone, setIsWalletScanDone] = useState(false)

  const [emotion, setEmotion] = useState<TsundereEmotion>("Neutral")
  const [dialogue, setDialogue] = useState("Memeriksa status...")

  // --- 2. INISIALISASI AUDIO HOOK ---
  const { playVoice } = useTsundereVoice()

  // --- 3. HELPER UNTUK SINKRONISASI UI & AUDIO ---
  // Gunakan useCallback agar aman dimasukkan ke dalam dependency array anak (jika perlu)
  const triggerDialogue = useCallback((entry: { text: string; emotion: TsundereEmotion; audioFile?: string }) => {
    setEmotion(entry.emotion)
    setDialogue(entry.text)
    playVoice(entry.emotion, entry.audioFile)
  }, [playVoice])

  // Menandai bahwa komponen sudah di-render secara client-side
  useEffect(() => {
    setIsMounted(true)
    const scanTimer = setTimeout(() => {
      setIsWalletScanDone(true)
    }, 500)
    
    return () => clearTimeout(scanTimer)
  }, [])

  const hasNoWallets = useMemo(() => {
    const valid = connectors.filter(
      (c) => c.name.toLowerCase() !== "injected" && c.id !== "injected"
    )
    return valid.length === 0
  }, [connectors])

  // ==========================================
  // EFEK 1: Reaksi Awal (Koneksi & Ketersediaan Dompet)
  // ==========================================
  useEffect(() => {
    if (!isMounted) return

    if (isConnected) {
      triggerDialogue(tsundereDialogues.idleConnected())
    } else {
      if (!isWalletScanDone) {
        setEmotion("Neutral")
        setDialogue("Mencari dompet...")
        return
      }

      if (hasNoWallets) {
        triggerDialogue(tsundereDialogues.noWallet())
      } else {
        triggerDialogue(tsundereDialogues.idleDisconnected())
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isConnected, hasNoWallets, isMounted, isWalletScanDone])

  // ==========================================
  // EFEK 2: Reaksi Perubahan Tema (Silau/Gelap)
  // ==========================================
  useEffect(() => {
    if (!isMounted) return

    if (isInitialThemeRender.current) {
      isInitialThemeRender.current = false
      return
    }

    const currentTheme = theme === 'system' ? systemTheme : theme

    if (currentTheme === 'light') {
      triggerDialogue(tsundereDialogues.themeLight())
    } else if (currentTheme === 'dark') {
      triggerDialogue(tsundereDialogues.themeDark())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, systemTheme, isMounted])

  // ==========================================
  // UTILITY & HANDLER
  // ==========================================
  const shortAddress = useMemo(() => {
    if (!address) return "-"
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }, [address])

  const handleCopyAddress = () => {
    if (!address) return
    navigator.clipboard.writeText(address)
    toast.success("Alamat dompet disalin!")
    
    // Gunakan helper di sini
    triggerDialogue(tsundereDialogues.copyAddress())
  }

  // ==========================================
  // MENCEGAH HYDRATION MISMATCH
  // ==========================================
  if (!isMounted) {
    return (
      <div className="w-full rounded-3xl border bg-background/80 p-8 shadow-xl backdrop-blur-xl flex justify-center items-center h-[500px]">
        <div className="animate-pulse text-muted-foreground text-sm font-medium">
          Membangunkan Tsundere-chan...
        </div>
      </div>
    )
  }

  return (
    <div className="w-full rounded-3xl border bg-background/80 p-4 shadow-xl backdrop-blur-xl lg:p-5">
      
      {/* Header Terminal */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Wallet Assistant
          </p>
        </div>

        <span
          className={[
            "inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider",
            isConnected
              ? "border-emerald-500/30 text-emerald-600"
              : "border-muted-foreground/20 text-muted-foreground",
          ].join(" ")}
        >
          {isConnected ? "Connected" : "Disconnected"}
        </span>
      </div>

      {/* Blok Active Wallet */}
      <div className="mb-4 rounded-2xl border bg-muted/30 px-4 py-3">
        <p className="text-xs text-muted-foreground">Active wallet</p>
        
        <div 
          onClick={handleCopyAddress}
          className="group flex cursor-pointer items-center gap-3 w-max rounded-md py-1 pr-2 transition-colors hover:bg-muted/60 active:scale-[0.98]"
          title="Klik untuk menyalin alamat lengkap"
        >
          <p className="font-mono text-sm break-all text-foreground group-hover:text-primary transition-colors">
            {shortAddress}
          </p>
          <Copy className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        
        <p className="text-xs text-muted-foreground mt-1">
          Chain: {chain?.name ?? "-"}
        </p>
      </div>

      {/* Main Grid: Avatar & Forms */}
      <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">
        <div className="lg:sticky lg:top-24">
          <TsundereAvatar 
            emotion={emotion} 
            dialogue={dialogue} 
            // Gunakan helper di onPoke
            onPoke={(newEmotion, newDialogue) => {
              triggerDialogue({ emotion: newEmotion, text: newDialogue })
            }}
          />
        </div>

        <div className="min-w-0">
          <AnimatePresence mode="wait">
            {!isConnected ? (
<motion.div
                key="connect"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
              >
                {/* UBAH BAGIAN INI */}
                <ConnectScreen onTriggerDialogue={triggerDialogue} />
              </motion.div>
            ) : (
              <motion.div
                key="transfer"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
              >
                {/* UBAH BAGIAN INI JUGA */}
                <TransferForm onTriggerDialogue={triggerDialogue} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}