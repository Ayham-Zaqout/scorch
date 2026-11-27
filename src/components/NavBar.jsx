"use client"

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Flame, ShoppingBag, Menu, X, MapPin, Search, Receipt } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import CartDrawer from '@/components/CartDrawer';

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { openCart, totalItems } = useCart();

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 24);
        handler();
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    const navLinks = [
        { label: 'Menu', href: '/menu', icon: Search },
        { label: 'Locations', href: '/locations', icon: MapPin },
        { label: 'Track Order', href: '/track', icon: Receipt },
    ];

    const isHome = pathname === '/' || pathname === '';
    const isTransparent = isHome && !scrolled;

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${scrolled
                    ? 'glass border-b border-ink-200/80 py-2.5 shadow-soft'
                    : isHome
                        ? 'bg-transparent py-4'
                        : 'glass border-b border-ink-200/40 py-2.5'
                    }`}
            >
                <nav className="container-sc flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-scorch-600">
                            <Flame className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className={`font-display text-2xl tracking-wide ${isTransparent ? 'text-white' : 'text-ink-900'
                                }`}>
                                SCORCH
                            </span>
                            <span className={`text-[10px] font-bold tracking-widest uppercase mt-0.5 ${isTransparent ? 'text-scorch-300' : 'text-scorch-500'
                                }`}>
                                Burgers & Shakes
                            </span>
                        </div>
                    </Link>

                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${active
                                        ? 'text-scorch-600'
                                        : isTransparent
                                            ? 'text-white/70 hover:text-white hover:bg-white/10'
                                            : 'text-ink-500 hover:text-ink-900 hover:bg-ink-100'
                                        }`}
                                >
                                    {link.label}
                                    {active && (
                                        <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-scorch-500" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Link
                            href="/menu"
                            className="hidden sm:inline-flex btn-primary btn-sm"
                        >
                            Order
                        </Link>
                        <button
                            aria-label={`Cart, ${totalItems} item${totalItems === 1 ? "" : "s"}`}
                            onClick={openCart}
                            className={`relative flex items-center gap-2 rounded-full border px-4 py-2.5 shadow-soft transition-colors duration-300 ${isTransparent
                                ? 'bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20'
                                : 'bg-white hover:bg-ink-50 border-ink-200 text-ink-800'
                                }`}
                        >
                            <ShoppingBag className={`h-5 w-5 transition-colors duration-300 ${isTransparent ? 'text-white' : 'text-ink-600'
                                }`} />
                            <span className={`hidden sm:inline text-sm font-semibold ${isTransparent ? 'text-white' : 'text-ink-800'
                                }`}>
                                Cart
                            </span>
                            {totalItems > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-scorch-500 px-1.5 text-xs font-bold text-white animate-bounce-in shadow-scorch">
                                    {totalItems}
                                </span>
                            )}
                        </button>
                        <button
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileOpen}
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className={`md:hidden flex h-10 w-10 items-center justify-center rounded-full border shadow-soft transition-colors duration-300 ${isTransparent
                                ? 'bg-white/10 backdrop-blur-md border-white/20 text-white'
                                : 'bg-white border-ink-200 text-ink-700'
                                }`}
                        >
                            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </nav>
            </header>

            {mobileOpen && (
                <div className="fixed inset-0 z-40 md:hidden">
                    <div
                        className="absolute inset-0 bg-ink-900/30 backdrop-blur-sm"
                        onClick={() => setMobileOpen(false)}
                    />
                    <div className="absolute top-20 left-4 right-4 rounded-3xl bg-white border border-ink-200 p-3 shadow-elevated overflow-hidden">
                        {navLinks.map((link) => {
                            const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-base font-semibold transition-colors duration-300 ${active
                                        ? 'text-scorch-600 bg-scorch-50'
                                        : 'text-ink-700 hover:bg-ink-50'
                                        }`}
                                >
                                    <link.icon className="h-5 w-5" />
                                    {link.label}
                                    {active && <span className="ml-auto h-2 w-2 rounded-full bg-scorch-500" />}
                                </Link>
                            );
                        })}
                        <Link href="/menu" className="btn-primary w-full mt-2 py-3.5">
                            Start Your Order
                        </Link>
                    </div>
                </div>
            )}

            <CartDrawer />
        </>
    );
}
