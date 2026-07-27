import { Coffee } from 'lucide-react';

export default function FloatingSupportButton() {
    return (
        <div className="fixed bottom-6 right-6 z-50 group">
            {/* Tooltip Tsundere (Muncul saat di-hover) */}
            <div className="absolute -top-12 right-0 opacity-0 transition-all translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 bg-background/90 backdrop-blur-md border border-primary/20 text-primary text-xs italic font-medium py-2 px-4 rounded-xl whitespace-nowrap pointer-events-none shadow-lg">
                "I-ini cuma buat beli kopi ya, jangan ge-er!"
            </div>

            <a
                href="https://trakteer.id/arxycth/tip"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dukung Project"
                className="
                    flex
                    items-center
                    gap-2
                    rounded-full
                    bg-primary
                    px-4
                    py-3
                    text-primary-foreground
                    shadow-lg
                    shadow-primary/30
                    transition-all
                    duration-300
                    hover:scale-105
                    hover:shadow-primary/50
                    active:scale-95
                "
            >
                {/* Efek rotasi kecil pada ikon saat tombol di-hover */}
                <Coffee size={18} className="transition-transform duration-300 group-hover:rotate-12" />

                <span className="hidden sm:inline font-medium text-sm">
                    Traktir Kopi
                </span>
            </a>
        </div>
    );
}