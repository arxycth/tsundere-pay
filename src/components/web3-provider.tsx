"use client"

import { useState, type ReactNode } from 'react'
import { WagmiProvider, type State } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from '@/config/wagmi'

export function Web3Provider({ 
  children, 
  initialState 
}: { 
  children: ReactNode;
  initialState?: State; // Tambahkan typing State dari wagmi
}) {
  // Inisialisasi React Query
  const [queryClient] = useState(() => new QueryClient())

  return (
    // Masukkan initialState ke WagmiProvider untuk sinkronisasi SSR yang sempurna
    <WagmiProvider config={config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}