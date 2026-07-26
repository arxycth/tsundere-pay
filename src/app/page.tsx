import { TsundereTerminal } from "@/components/tsundere-terminal"
import { ThemeToggle } from "@/components/theme-toggle"
import { WalletCards } from "lucide-react"
import FloatingSupportButton from "@/components/floatingSupportButton"

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/30">
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />

      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-3 cursor-pointer transition-opacity hover:opacity-80">
            <WalletCards className="w-7 h-7 text-primary" />
            <span className="font-bold text-xl tracking-tight text-primary">
              TsunderePay
            </span>
          </div>
          <nav className="flex items-center gap-4">
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-5xl relative group">
          <div className="absolute -inset-1 bg-linear-to-r from-primary/40 to-accent/40 rounded-2xl blur-lg opacity-25 group-hover:opacity-45 transition duration-1000" />
          <div className="relative">
            <TsundereTerminal />
          </div>
        </div>
      </main>
      <FloatingSupportButton />
      <footer className="py-6 border-t border-border/40 mt-auto bg-background/50">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 max-w-5xl px-4 md:flex-row">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            Dibangun dengan Next.js & Wagmi. <br className="md:hidden" />
            Character Assets by{" "}
            <a
              href="https://studentspub.itch.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary font-medium"
            >
              studentspub
            </a>
            .
          </p>
          <div className="text-sm font-mono text-muted-foreground/60">
            © {new Date().getFullYear()} TsunderePay
          </div>
        </div>
      </footer>
    </div>
  )
}