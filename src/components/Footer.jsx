import Link from "next/link";
import { Flame, ArrowRight } from "lucide-react";

const links = [
    { label: "Menu", href: "/menu" },
    { label: "Locations", href: "/locations" },
    { label: "Track Order", href: "/track" },
];

export default function Footer() {
    return (
        <footer className="bg-ink-950 text-white">
            <div className="container-sc py-12">
                <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-xs">
                        <Link href="/" className="mb-4 flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-scorch-600">
                                <Flame className="h-5 w-5 text-white" aria-hidden="true" />
                            </span>
                            <span className="font-display text-2xl tracking-wide">SCORCH</span>
                        </Link>
                        <p className="text-sm leading-relaxed text-white/60">
                            Fire-grilled burgers, crispy chicken and hand-spun shakes. Find your nearest
                            Scorch for hours and contact details.
                        </p>
                    </div>

                    <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
                        <h2 className="text-xs font-bold uppercase tracking-widest text-white/90">Explore</h2>
                        {links.map((link) => (
                            <Link key={link.href} href={link.href} className="text-white/60 transition-colors hover:text-scorch-300">
                                {link.label}
                            </Link>
                        ))}
                        <Link href="/menu" className="mt-2 inline-flex items-center gap-1.5 font-bold text-scorch-300 hover:text-scorch-200">
                            Start an order
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </nav>
                </div>

                <p className="mt-10 border-t border-white/10 pt-6 text-xs text-white/50">
                    © {new Date().getFullYear()} Scorch. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
