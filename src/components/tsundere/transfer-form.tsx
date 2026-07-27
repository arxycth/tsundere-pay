"use client"

import { useEffect, useMemo, useState, useRef } from "react"
import {
  useAccount,
  useBalance,
  useDisconnect,
  useSendTransaction,
  useSwitchChain,
  useEnsAddress,
} from "wagmi"
import { mainnet } from "wagmi/chains"
import { parseEther, formatUnits, isAddress, formatEther } from "viem"
import { toast } from "sonner"
import { supportedChains } from "@/config/wagmi"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TsundereEmotion } from "./types"
import { NativeBalancesPanel } from "./native-balances"
import { tsundereDialogues } from "./dialogues"

interface TransferFormProps {
  onTriggerDialogue: (entry: { text: string; emotion: TsundereEmotion; audioFile?: string }) => void
}

export function TransferForm({ onTriggerDialogue }: TransferFormProps) {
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

  const { data: resolvedEnsAddress, isLoading: isEnsResolving } = useEnsAddress({
    name: recipient.endsWith(".eth") ? recipient : undefined,
    chainId: mainnet.id,
  })

  useEffect(() => {
    if (chainId) setTargetChainId(chainId)
  }, [chainId])

  const formattedBalance = useMemo(() => {
    if (!balance) return "0"
    return formatUnits(balance.value, balance.decimals)
  }, [balance])

  // ==========================================
  // IDLE TRACKER (AFK DETECTION)
  // ==========================================
  useEffect(() => {
    let timeout: NodeJS.Timeout

    const resetIdleTimer = () => {
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        onTriggerDialogue(tsundereDialogues.idleTimeout())
      }, 20000) 
    }

    window.addEventListener("mousemove", resetIdleTimer)
    window.addEventListener("keydown", resetIdleTimer)
    window.addEventListener("click", resetIdleTimer)

    resetIdleTimer()

    return () => {
      clearTimeout(timeout)
      window.removeEventListener("mousemove", resetIdleTimer)
      window.removeEventListener("keydown", resetIdleTimer)
      window.removeEventListener("click", resetIdleTimer)
    }
  }, [onTriggerDialogue])

  const currentChain = supportedChains.find((chain) => chain.id === targetChainId)
  const activeChain = supportedChains.find((chain) => chain.id === chainId)

  const lastCheckedChain = useRef<number | null>(null)

  useEffect(() => {
    if (balance && chainId) {
      if (lastCheckedChain.current !== chainId) {
        lastCheckedChain.current = chainId 
        
        if (balance.value === BigInt(0)) {
          onTriggerDialogue(tsundereDialogues.poorBalance())
        }
      }
    }
  }, [balance, chainId, onTriggerDialogue])

  const handleRecipientChange = (val: string) => {
    setRecipient(val)
    if (!val) {
      onTriggerDialogue(tsundereDialogues.recipientEmpty())
      return
    }

    const inputLower = val.toLowerCase()
    const myAddress = address?.toLowerCase()
    const VITALIK_ADDRESS = "0xd8da6bf26964af9d7eed9e03e53415d37aa96045"

    if (inputLower === VITALIK_ADDRESS || inputLower === "vitalik.eth") {
      onTriggerDialogue(tsundereDialogues.vitalikEasterEgg())
      return
    }

    if (inputLower.endsWith(".eth")) {
      onTriggerDialogue(tsundereDialogues.ensDetected())
      return
    }

    if (isAddress(val)) {
      if (myAddress && inputLower === myAddress) {
        onTriggerDialogue(tsundereDialogues.selfTransfer())
      } else {
        onTriggerDialogue(tsundereDialogues.addressValid())
      }
    } 
    else if (val.length > 10) {
      onTriggerDialogue(tsundereDialogues.addressInvalid())
    }
  }

  const handleAmountChange = (val: string) => {
    setAmount(val)

    if (!val || Number(val) === 0) {
      onTriggerDialogue(tsundereDialogues.amountEmpty())
      return
    }

    try {
      const valueAsWei = parseEther(val)
      if (!balance) return

      if (valueAsWei > balance.value) {
        onTriggerDialogue(tsundereDialogues.amountTooHigh())
      } else {
        onTriggerDialogue(tsundereDialogues.amountValid())
      }
    } catch {
      onTriggerDialogue(tsundereDialogues.amountInvalid())
    }
  }

  const handleMaxBalance = () => {
    if (!balance || Number(formattedBalance) === 0) {
      onTriggerDialogue(tsundereDialogues.percentageEmpty())
      return
    }
    
    setAmount(formattedBalance)
    onTriggerDialogue(tsundereDialogues.maxBalance())
  }

  const handleAddressFocus = () => {
    if (!recipient) {
      onTriggerDialogue(tsundereDialogues.addressFocus())
    }
  }

  const handleAmountFocus = () => {
    if (!amount) {
      onTriggerDialogue(tsundereDialogues.amountFocus())
    }
  }

  const handleDisconnectHover = () => {
    onTriggerDialogue(tsundereDialogues.disconnectHover())
  }

  const handleChainChange = async (nextChainId: number) => {
    setTargetChainId(nextChainId)
    const nextChain = supportedChains.find((chain) => chain.id === nextChainId)
    if (!nextChain) return

    onTriggerDialogue(tsundereDialogues.chainChange(nextChain.name))

    if (chainId !== nextChainId) {
      try {
        await switchChainAsync?.({ chainId: nextChainId })
      } catch {
        onTriggerDialogue(tsundereDialogues.switchFail())
      }
    }
  }

  const handleSend = async () => {
    if (!recipient || !amount) {
      toast.error("Isi kedua kolom.")
      onTriggerDialogue(tsundereDialogues.formEmpty())
      return
    }

    try {
      onTriggerDialogue(tsundereDialogues.sendStart())

      const finalToAddress = resolvedEnsAddress || recipient

      if (!isAddress(finalToAddress)) {
        onTriggerDialogue(tsundereDialogues.invalidResolve())
        toast.error("Alamat penerima gagal divalidasi.")
        return
      }

      if (chainId !== targetChainId) {
        const nextChain = supportedChains.find((chain) => chain.id === targetChainId)
        if (nextChain) {
          onTriggerDialogue(tsundereDialogues.chainChange(nextChain.name))
          await switchChainAsync?.({ chainId: targetChainId })
        }
      }

      const hash = await sendTransactionAsync({
        to: finalToAddress as `0x${string}`,
        value: parseEther(amount),
      })

      onTriggerDialogue(tsundereDialogues.sendSuccess(hash))
      
      const explorerUrl = currentChain?.blockExplorers?.default?.url

      if (explorerUrl) {
        toast.success("Transaksi berhasil dikirim.", {
          duration: Infinity,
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
      onTriggerDialogue(tsundereDialogues.sendFail())
      toast.error("Transaksi gagal atau dibatalkan.")
      console.error(error)
    }
  }

  const handlePercentageClick = (percentage: number) => {
    if (!balance || balance.value === BigInt(0)) {
      toast.error("Saldo kosong!")
      onTriggerDialogue(tsundereDialogues.percentageEmpty())
      return
    }

    if (percentage === 100) {
      handleMaxBalance()
      return
    }

    const calculatedValue = (balance.value * BigInt(percentage)) / BigInt(100)
    const formatted = formatEther(calculatedValue)
    
    setAmount(Number(formatted).toString())

    if (percentage === 25) {
      onTriggerDialogue(tsundereDialogues.percentage25())
    } else if (percentage === 50) {
      onTriggerDialogue(tsundereDialogues.percentage50())
    } else if (percentage === 75) {
      onTriggerDialogue(tsundereDialogues.percentage75())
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

        {/* Input Amount Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Amount
            </label>
            <span className="text-xs text-muted-foreground">
              Saldo: <span className="font-mono text-foreground">{formattedBalance.substring(0, 8)} {balance?.symbol}</span>
            </span>
          </div>

          <div className="relative">
            <Input
              type="number"
              placeholder="0.01"
              value={amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              onFocus={handleAmountFocus}
              className="font-mono h-11 pr-16"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground pointer-events-none">
              {balance?.symbol || "ETH"}
            </div>
          </div>

          {/* Quick Percentage Chips */}
          <div className="flex gap-2">
            {[25, 50, 75, 100].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => handlePercentageClick(pct)}
                className="flex-1 rounded-md border bg-muted/30 py-1.5 text-[11px] font-medium text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary active:scale-95"
              >
                {pct === 100 ? "MAX" : `${pct}%`}
              </button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="grid gap-2 sm:grid-cols-2">
          <Button
            className="h-11 w-full font-semibold"
            onClick={handleSend}
            disabled={isConfirming || isSwitching || isEnsResolving}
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
              onTriggerDialogue(tsundereDialogues.disconnectCancel())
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