import { WalletCards, Mail, Briefcase } from "lucide-react"
import { GithubIcon, InstagramIcon } from "@/components/brand-icons"

export function SiteFooter() {
  return (
    <footer className="py-12 border-t border-border/40 bg-background/50">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="grid gap-8 md:grid-cols-2">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <WalletCards className="w-5 h-5 text-primary" />
              <span className="font-bold text-lg tracking-tight">TsunderePay</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Dibangun dengan Next.js, Tailwind CSS & Wagmi. <br />
              Character Assets by{" "}
              <a href="https://studentspub.itch.io/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary font-medium transition-colors">
                studentspub
              </a>.
              <br />
              Voice Synthesis by{" "}
              <a href="https://voicevox.hiroshiba.jp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary font-medium transition-colors">
                VOICEVOX (Shikoku Metan)
              </a>.
            </p>
          </div>

          <div className="flex flex-col md:items-end space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Connect with Developer</p>
            <div className="flex items-center gap-4 text-muted-foreground">
              <a href="https://github.com/arxycth" aria-label="GitHub Profile" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <GithubIcon className="w-5 h-5" />
              </a>
              <a href="https://arxy.my.id" aria-label="Portfolio Website" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <Briefcase className="w-5 h-5" />
              </a>
              <a href="https://instagram.com/dimasdlhr" aria-label="Instagram Profile" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a href="mailto:dimasadiluhur@gmail.com" aria-label="Email Developer" className="hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/20 text-center space-y-2">
          <p className="text-sm font-mono text-muted-foreground/60">
            © {new Date().getFullYear()} TsunderePay. Designed & Developed by Dimas Adiluhur Panggarbesi.
          </p>
          <p className="text-[10px] text-muted-foreground/40 italic">
            "B-bukan berarti proyek ini dibuat untukmu, Baka!"
          </p>
        </div>
      </div>
    </footer>
  )
}