import Link from 'next/link';
import { Flame, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { FaInstagram, FaTwitter, FaFacebook, } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="relative bg-ink-950 text-white overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 rounded-full bg-scorch-500/10 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-100 h-50 rounded-full bg-scorch-700/10 blur-[100px] pointer-events-none" />

            <div className="relative container-sc pt-20 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
                    <div className="md:col-span-4">
                        <Link href="/" className="flex items-center gap-3 mb-5 group">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-scorch-500 shadow-scorch transition-transform duration-300 group-hover:scale-105">
                                <Flame className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex flex-col leading-none">
                                <span className="font-display text-2xl tracking-wide text-white">SCORCH</span>
                                <span className="text-[10px] font-bold tracking-widest uppercase text-scorch-400 mt-0.5">
                                    Fire-Grilled
                                </span>
                            </div>
                        </Link>
                        <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                            Fire-grilled fast food, delivered. We don&apos;t do lukewarm. We do flavor
                            that burns itself into memory.
                        </p>
                        <div className="flex gap-3 mt-6">
                            {[
                                { Icon: FaInstagram, label: 'Instagram' },
                                { Icon: FaTwitter, label: 'Twitter' },
                                { Icon: FaFacebook, label: 'Facebook' },
                            ].map(({ Icon, label }) => (
                                <a
                                    key={label}
                                    href="#"
                                    aria-label={label}
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-scorch-500 hover:border-scorch-500 text-white/60 hover:text-white transition-colors duration-300"
                                >
                                    <Icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <h3 className="text-xs font-bold text-white/90 mb-5 tracking-widest uppercase">Explore</h3>
                        <ul className="space-y-3">
                            {[
                                { label: 'Menu', href: '/menu' },
                                { label: 'Locations', href: '/locations' },
                                { label: 'Our Story', href: '/about' },
                                { label: 'Track Order', href: '/track' },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/50 hover:text-scorch-400 transition-colors duration-300 inline-flex items-center group"
                                    >
                                        <span className="w-0 group-hover:w-3 h-px bg-scorch-400 mr-0 group-hover:mr-2 transition-all duration-300 overflow-hidden" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-3">
                        <h3 className="text-xs font-bold text-white/90 mb-5 tracking-widest uppercase">Contact</h3>
                        <ul className="space-y-3.5 text-sm text-white/50">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-4 w-4 mt-0.5 text-scorch-400 shrink-0" />
                                <span>142 Ember Street, New York, NY 10001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-scorch-400 shrink-0" />
                                <a href="tel:+12125553478" className="hover:text-scorch-400 transition-colors duration-300">(212) 555-3478</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-scorch-400 shrink-0" />
                                <a href="mailto:hello@scorch.com" className="hover:text-scorch-400 transition-colors duration-300">hello@scorch.com</a>
                            </li>
                        </ul>
                    </div>

                    <div className="md:col-span-3">
                        <h3 className="text-xs font-bold text-white/90 mb-5 tracking-widest uppercase">Hours</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex justify-between items-center">
                                <span className="text-white/50">Mon - Thu</span>
                                <span className="text-white/80 font-medium">11AM - 12AM</span>
                            </li>
                            <li className="flex justify-between items-center">
                                <span className="text-white/50">Fri - Sat</span>
                                <span className="text-white/80 font-medium">11AM - 2AM</span>
                            </li>
                            <li className="flex justify-between items-center">
                                <span className="text-white/50">Sunday</span>
                                <span className="text-white/80 font-medium">11AM - 11PM</span>
                            </li>
                        </ul>
                        <Link
                            href="/menu"
                            className="inline-flex items-center gap-1.5 mt-6 text-sm font-bold text-scorch-400 hover:text-scorch-300 transition-colors duration-300 group"
                        >
                            Start an order
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/40">
                        © 2026 Scorch. All rights reserved. Fire-grilled, never frozen.
                    </p>
                    <div className="flex gap-6 text-xs text-white/40">
                        <span className="hover:text-white/70 transition-colors duration-300 cursor-pointer">Privacy Policy</span>
                        <span className="hover:text-white/70 transition-colors duration-300 cursor-pointer">Terms of Service</span>
                        <span className="hover:text-white/70 transition-colors duration-300 cursor-pointer">Accessibility</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}