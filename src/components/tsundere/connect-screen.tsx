"use client"

import { useEffect, useMemo, useState } from "react"
import { useConnect } from "wagmi"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"
import { TsundereEmotion } from "./types"
import { tsundereDialogues } from "./dialogues"

// --- 1. UBAH INTERFACE PROPS ---
interface ConnectScreenProps {
  onTriggerDialogue: (entry: { text: string; emotion: TsundereEmotion; audioFile?: string }) => void
}

export function ConnectScreen({ onTriggerDialogue }: ConnectScreenProps) {
  const { connectors, connectAsync, isPending } = useConnect()
  const [selectedConnectorId, setSelectedConnectorId] = useState("")

  const displayConnectors = useMemo(() => {
    // Saring secara paksa konektor yang bernama atau ber-ID "injected"
    // karena ini biasanya adalah konektor 'hantu' bawaan Wagmi saat kosong
    return connectors.filter(
      (connector) => 
        connector.name.toLowerCase() !== "injected" && 
        connector.id !== "injected"
    )
  }, [connectors])

  const selectedConnector = useMemo(() => {
    return (
      displayConnectors.find((connector) => connector.uid === selectedConnectorId) ??
      displayConnectors[0]
    )
  }, [displayConnectors, selectedConnectorId])

  // --- FITUR BARU: Handler Ganti Pilihan Dropdown ---
  const handleConnectorChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newId = e.target.value
    setSelectedConnectorId(newId)

    const nextConnector = displayConnectors.find((c) => c.uid === newId)
    if (nextConnector) {
      // --- 2. GUNAKAN HELPER ---
      onTriggerDialogue(tsundereDialogues.walletChange(nextConnector.name))
    }
  }

  // --- FITUR BARU: Deteksi Jika Tidak Ada Wallet Terpasang ---
  const hasNoWallets = displayConnectors.length === 0

  const handleConnect = async () => {
    if (!selectedConnector) return

    try {
      // --- 3. GUNAKAN HELPER UNTUK PROMPT ---
      onTriggerDialogue(tsundereDialogues.connectPrompt())

      await connectAsync({ connector: selectedConnector })

      // --- 4. GUNAKAN HELPER JIKA SUKSES ---
      onTriggerDialogue(tsundereDialogues.connectSuccess())
    } catch {
      // --- 5. GUNAKAN HELPER JIKA GAGAL/REJECT ---
      onTriggerDialogue(tsundereDialogues.connectError())
    }
  }

  return (
    <div className="w-full rounded-2xl border bg-card p-4 shadow-sm space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Wallet
          </p>
          <p className="text-sm font-medium text-foreground">Offline</p>
        </div>
        <span className="inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {hasNoWallets ? "Error" : "Idle"}
        </span>
      </div>

      {hasNoWallets ? (
        // UI Jika Wallet Kosong
        <div className="flex flex-col items-center gap-3 rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-center">
          <AlertCircle className="h-8 w-8 text-destructive opacity-80" />
          <p className="text-sm font-medium text-destructive">
            Tidak ada dompet Web3 yang terdeteksi.
          </p>
          <a
            href="https://metamask.io/download/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-primary underline underline-offset-4 transition-colors"
          >
            Install MetaMask Extension
          </a>
        </div>
      ) : (
        // UI Normal (Dropdown & Button)
        <>
          <div className="space-y-2">
            <select
              value={selectedConnectorId}
              onChange={handleConnectorChange} 
              className="h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none transition focus:ring-2 focus:ring-primary/30"
            >
              {displayConnectors.map((connector) => (
                <option key={connector.uid} value={connector.uid}>
                  {connector.name}
                </option>
              ))}
            </select>
          </div>

          <Button 
            className="h-11 w-full font-semibold" 
            onClick={handleConnect} 
            disabled={isPending}
          >
            {isPending ? "Connecting..." : "Connect"}
          </Button>
        </>
      )}
    </div>
  )
}