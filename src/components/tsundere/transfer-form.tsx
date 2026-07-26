"use client"

import { useEffect, useMemo, useState, useRef } from "react"
import {
  useAccount,
  useBalance,
  useDisconnect,
  useSendTransaction,
  useSwitchChain,
  useEnsAddress, // <-- Tambahkan ini
} from "wagmi"
import { mainnet } from "wagmi/chains" // <-- Tambahkan ini
import { parseEther, formatUnits, isAddress } from "viem"
import { toast } from "sonner"
import { supportedChains } from "@/config/wagmi"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TsundereEmotion } from "./types"
import { NativeBalancesPanel } from "./native-balances"
import { tsundereDialogues } from "./dialogues"

interface TransferFormProps {
  setEmotion: (emotion: TsundereEmotion) => void
  setDialogue: (dialogue: string) => void
}

export function TransferForm({
  setEmotion,
  setDialogue,
}: TransferFormProps) {
  const { address, chainId } = useAccount()
  const { data: balance } = useBalance({ address })
  const { mutate: disconnectWallet } = useDisconnect()
  const { sendTransactionAsync, isPending: isConfirming } = useSendTransaction()
  const { switchChainAsync, isPending: isSwitching } = useSwitchChain()

  const [recipient, setRecipient] = useState("")
  const [amount, setAmount] = useState("")
  const [targetChainId, setTargetChainId] = useState<number>(
    chainId ?? supportedChains[0].id
  )

  // FITUR BARU: Auto-Resolve ENS Name
  // Wagmi akan otomatis memanggil API jika string berakhiran .eth
  const { data: resolvedEnsAddress, isLoading: isEnsResolving } = useEnsAddress({
    name: recipient.endsWith(".eth") ? recipient : undefined,
    chainId: mainnet.id, // ENS selalu merujuk ke Mainnet
  })

  useEffect(() => {
    if (chainId) setTargetChainId(chainId)
  }, [chainId])

  const formattedBalance = useMemo(() => {
    if (!balance) return "0"
    return formatUnits(balance.value, balance.decimals)
  }, [balance])

  // ==========================================
  // FITUR BARU 1: IDLE TRACKER (AFK DETECTION)
  // ==========================================
  useEffect(() => {
    let timeout: NodeJS.Timeout

    const resetIdleTimer = () => {
      clearTimeout(timeout)
      // Jika tidak ada aktivitas selama 20 detik, karakter akan marah
      timeout = setTimeout(() => {
        setEmotion("Annoyed")
        setDialogue(tsundereDialogues.idleTimeout())
      }, 20000) 
    }

    // Pasang sensor aktivitas di seluruh layar
    window.addEventListener("mousemove", resetIdleTimer)
    window.addEventListener("keydown", resetIdleTimer)
    window.addEventListener("click", resetIdleTimer)

    resetIdleTimer() // Mulai penghitung waktu saat komponen dirender perdana

    // Bersihkan sensor saat komponen ditutup agar tidak membebani memori
    return () => {
      clearTimeout(timeout)
      window.removeEventListener("mousemove", resetIdleTimer)
      window.removeEventListener("keydown", resetIdleTimer)
      window.removeEventListener("click", resetIdleTimer)
    }
  }, [setEmotion, setDialogue])

  const currentChain = supportedChains.find((chain) => chain.id === targetChainId)
  const activeChain = supportedChains.find((chain) => chain.id === chainId)

  const lastCheckedChain = useRef<number | null>(null)

  useEffect(() => {
    // Pastikan data balance dan chainId sudah ter-load dengan benar
    if (balance && chainId) {
      // Hanya ledek pengguna 1 kali setiap kali mereka masuk ke jaringan baru
      if (lastCheckedChain.current !== chainId) {
        lastCheckedChain.current = chainId // Catat jaringan yang sudah dicek
        
        if (balance.value === BigInt(0)) {
          setEmotion("Smug") // Mengejek karena miskin
          setDialogue(tsundereDialogues.poorBalance())
        }
      }
    }
  }, [balance, chainId, setEmotion, setDialogue])

  const handleRecipientChange = (val: string) => {
    setRecipient(val)
    if (!val) {
      setEmotion("Neutral")
      setDialogue("Siapa penerimanya? Kok dihapus?")
      return
    }

    const inputLower = val.toLowerCase()
    const myAddress = address?.toLowerCase()
    const VITALIK_ADDRESS = "0xd8da6bf26964af9d7eed9e03e53415d37aa96045"

    // 1. Cek Easter Egg Vitalik Buterin (baik alamat 0x maupun nama .eth)
    if (inputLower === VITALIK_ADDRESS || inputLower === "vitalik.eth") {
      setEmotion("Surprised")
      setDialogue(tsundereDialogues.vitalikEasterEgg())
      return // Langsung stop logika di sini
    }

    // 2. Cek apakah pengguna mengetik nama domain ENS lain (berakhiran .eth)
    if (inputLower.endsWith(".eth")) {
      setEmotion("Smug")
      setDialogue("Oh, pakai ENS ya? Pamer nama .eth nih ceritanya?")
      return // Stop logika (karena isAddress pasti gagal baca .eth)
    }

    // 3. Validasi standar Address 0x
    if (isAddress(val)) {
      if (myAddress && inputLower === myAddress) {
        setEmotion("Smug") 
        setDialogue(tsundereDialogues.selfTransfer())
      } else {
        setEmotion("Smug")
        setDialogue(tsundereDialogues.addressValid())
      }
    } 
    // 4. Jika panjang sudah > 10 dan BUKAN .eth (Berarti alamat 0x yang ngawur)
    else if (val.length > 10) {
      setEmotion("Annoyed")
      setDialogue(tsundereDialogues.addressInvalid())
    }
  }

  const handleAmountChange = (val: string) => {
    setAmount(val)

    if (!val || Number(val) === 0) {
      setEmotion("Neutral")
      setDialogue(tsundereDialogues.amountEmpty())
      return
    }

    try {
      const valueAsWei = parseEther(val)
      if (!balance) return

      if (valueAsWei > balance.value) {
        setEmotion("Angry")
        setDialogue(tsundereDialogues.amountTooHigh())
      } else {
        setEmotion("Embarrassed")
        setDialogue(tsundereDialogues.amountValid())
      }
    } catch {
      setEmotion("Annoyed")
      setDialogue(tsundereDialogues.amountInvalid())
    }
  }

  // ==========================================
  // FITUR BARU 2: MAX BALANCE CLICK
  // ==========================================
  const handleMaxBalance = () => {
    if (!balance || Number(formattedBalance) === 0) {
      setEmotion("Annoyed")
      setDialogue("Saldomu kan kosong! Mau pencet maksimal dari mana?!")
      return
    }
    
    // Set nominal persis sama dengan saldo maksimal pengguna
    setAmount(formattedBalance)
    
    // Ganti ekspresi ke kaget dan panggil dialog max balance
    setEmotion("Surprised")
    setDialogue(tsundereDialogues.maxBalance())
  }

  const handleAddressFocus = () => {
    if (!recipient) {
      setEmotion("Playful")
      setDialogue(tsundereDialogues.addressFocus())
    }
  }

  const handleAmountFocus = () => {
    if (!amount) {
      setEmotion("Neutral")
      setDialogue(tsundereDialogues.amountFocus())
    }
  }

  const handleDisconnectHover = () => {
    setEmotion("Surprised")
    setDialogue(tsundereDialogues.disconnectHover())
  }

  const handleChainChange = async (nextChainId: number) => {
    setTargetChainId(nextChainId)
    const nextChain = supportedChains.find((chain) => chain.id === nextChainId)
    if (!nextChain) return

    setEmotion("Neutral")
    setDialogue(tsundereDialogues.chainChange(nextChain.name))

    if (chainId !== nextChainId) {
      try {
        await switchChainAsync?.({ chainId: nextChainId })
      } catch {
        setEmotion("Angry")
        setDialogue("Switch gagal. Periksa wallet-mu.")
      }
    }
  }

  const handleSend = async () => {
    if (!recipient || !amount) {
      toast.error("Isi kedua kolom.")
      setEmotion("Angry")
      setDialogue("Kolomnya masih kosong, baka!")
      return
    }

    try {
      setEmotion("processing")
      setDialogue(tsundereDialogues.sendStart())

      const finalToAddress = resolvedEnsAddress || recipient

      if (!isAddress(finalToAddress)) {
        setEmotion("Annoyed")
        setDialogue("Alamat tidak valid atau nama ENS tidak ditemukan!")
        toast.error("Alamat penerima gagal divalidasi.")
        return
      }

      if (chainId !== targetChainId) {
        const nextChain = supportedChains.find((chain) => chain.id === targetChainId)
        if (nextChain) {
          setEmotion("Neutral")
          setDialogue(tsundereDialogues.chainChange(nextChain.name))
          await switchChainAsync?.({ chainId: targetChainId })
        }
      }

      // Eksekusi transaksi
      const hash = await sendTransactionAsync({
        to: finalToAddress as `0x${string}`,
        value: parseEther(amount),
      })

      setEmotion("success")
      setDialogue(tsundereDialogues.sendSuccess(hash))
      
      // ==========================================
      // FITUR BARU: AUTO-GENERATE EXPLORER LINK
      // ==========================================
      // Ambil URL block explorer bawaan dari chain yang sedang aktif
      const explorerUrl = currentChain?.blockExplorers?.default?.url

      if (explorerUrl) {
        toast.success("Transaksi berhasil dikirim.", {
          duration: Infinity, // Toast tidak akan hilang otomatis
          action: {
            label: "Cek Explorer",
            onClick: () => window.open(`${explorerUrl}/tx/${hash}`, "_blank"),
          },
        })
      } else {
        toast.success("Transaksi berhasil dikirim.", {
          duration: Infinity,
        })
      }

    } catch (error) {
      setEmotion("Angry")
      setDialogue(tsundereDialogues.sendFail())
      toast.error("Transaksi gagal atau dibatalkan.")
      console.error(error)
    }
  }

  return (
    <div className="w-full space-y-4">
      <div className="rounded-2xl border bg-card p-4 shadow-sm space-y-4">
        
        {/* Header Transfer */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Transfer
            </p>
            <p className="text-sm font-medium">Online</p>
          </div>
          <span className="inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-600">
            Live
          </span>
        </div>

        {/* Dropdown Network */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Network
          </label>
          <select
            value={targetChainId}
            onChange={(e) => handleChainChange(Number(e.target.value))}
            className="h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none transition focus:ring-2 focus:ring-primary/30"
          >
            {supportedChains.map((chain) => (
              <option key={chain.id} value={chain.id}>
                {chain.name} ({chain.nativeCurrency.symbol})
              </option>
            ))}
          </select>
          <p className="text-[11px] text-muted-foreground">
            Active: {activeChain?.name ?? "-"} · Target: {currentChain?.name ?? "-"}
          </p>
        </div>

        {/* Input Address */}
        <div className="space-y-2">
          <Input
            placeholder="0x recipient"
            value={recipient}
            onChange={(e) => handleRecipientChange(e.target.value)}
            onFocus={handleAddressFocus}
            className="font-mono h-11"
          />
        </div>

        {/* Input Amount & Label Max Balance */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex justify-between items-center">
            <span>Amount ({balance?.symbol || "ETH"})</span>
            
            {/* Teks saldo ini sekarang bisa diklik (cursor-pointer & hover effect) */}
            <span 
              className="font-mono lowercase text-primary cursor-pointer hover:underline hover:text-accent transition-colors px-2 py-1 -mr-2 rounded-md hover:bg-muted"
              onClick={handleMaxBalance}
              title="Click to use Max Balance"
            >
              {formattedBalance.substring(0, 8)} {balance?.symbol}
            </span>
          </label>
          <Input
            type="number"
            placeholder="0.01"
            value={amount}
            onChange={(e) => handleAmountChange(e.target.value)}
            onFocus={handleAmountFocus}
            className="font-mono h-11"
          />
        </div>

        {/* Buttons */}
        <div className="grid gap-2 sm:grid-cols-2">
          <Button
            className="h-11 w-full font-semibold"
            onClick={handleSend}
            disabled={isConfirming || isSwitching || isEnsResolving} // Tambahkan isEnsResolving
          >
            {isEnsResolving
              ? "Resolving ENS..." 
              : isConfirming
                ? "Waiting..."
                : isSwitching
                  ? "Switching..."
                  : "Send"}
          </Button>

          <Button
            variant="ghost"
            className="h-11 w-full text-muted-foreground hover:text-destructive transition-colors"
            onClick={() => disconnectWallet()}
            onMouseEnter={handleDisconnectHover}
            onMouseLeave={() => {
              setEmotion("Neutral")
              setDialogue("Hmph, baguslah kalau batal.")
            }}
          >
            Disconnect
          </Button>
        </div>
      </div>

      <NativeBalancesPanel address={address} />
    </div>
  )
}