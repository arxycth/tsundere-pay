"use client"

import { useState } from "react"
import { useBalance } from "wagmi"
import type { Address } from "viem"
import { formatUnits } from "viem"
import { supportedChains } from "@/config/wagmi"

interface NativeBalancesPanelProps {
  address?: Address
}

function BalanceRow({
  address,
  chainId,
  chainName,
}: {
  address?: Address
  chainId: number
  chainName: string
}) {
  const { data: balance, isLoading } = useBalance({
    address,
    chainId,
  })

  const display = balance
    ? `${formatUnits(balance.value, balance.decimals).slice(0, 10)} ${balance.symbol}`
    : isLoading
      ? "Loading..."
      : "-"

  return (
    <div className="flex items-center justify-between rounded-xl border bg-muted/40 px-3 py-2">
      <div>
        <p className="text-sm font-medium">{chainName}</p>
        <p className="text-[11px] text-muted-foreground">Native coin</p>
      </div>
      <div className="text-right">
        <p className="font-mono text-sm">{display}</p>
      </div>
    </div>
  )
}

export function NativeBalancesPanel({ address }: NativeBalancesPanelProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-2xl border bg-card p-4 shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Balances
          </p>
          <p className="text-sm font-medium">Show per network</p>
        </div>
        <span className="rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {open ? "Hide" : "Show"}
        </span>
      </button>

      {open && (
        <div className="mt-4 grid gap-2">
          {supportedChains.map((chain) => (
            <BalanceRow
              key={chain.id}
              address={address}
              chainId={chain.id}
              chainName={chain.name}
            />
          ))}
        </div>
      )}
    </div>
  )
}