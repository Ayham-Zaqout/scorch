"use client"

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Flame, ShoppingBag, Menu, X, MapPin, Search, Plus, Minus, Trash2 } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const {
        isCartOpen,
        openCart,
        closeCart,
        items,
        updateQuantity,
        removeItem,
        subtotal,
        totalItems,
    } = useCart();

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
        { label: 'Track Order', href: '/track', icon: ShoppingBag },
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
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-scorch-500 shadow-scorch">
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
                            aria-label="Cart"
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
                            aria-label="Toggle menu"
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

            <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}>
                <div
                    className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm"
                    onClick={closeCart}
                />
                <div className={`absolute right-0 top-0 bottom-0 flex w-full max-w-md flex-col bg-white shadow-elevated transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}>
                    <div className="flex items-center justify-between border-b border-ink-200 px-6 py-5">
                        <h2 className="font-display text-2xl tracking-wide text-ink-900">
                            Your Cart
                        </h2>
                        <button
                            aria-label="Close cart"
                            onClick={closeCart}
                            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100 hover:text-ink-900 transition-colors"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {items.length === 0 ? (
                        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                            <ShoppingBag className="h-12 w-12 text-ink-200" />
                            <p className="text-ink-500 font-medium">Your cart is empty</p>
                            <Link href="/menu" onClick={closeCart} className="btn-primary btn-sm mt-2">
                                Browse Menu
                            </Link>
                        </div>
                    ) : (
                        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                            {items.map((item) => (
                                <div key={item.id} className="flex items-center gap-4 rounded-2xl border border-ink-100 p-3">
                                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ink-50">
                                        <Image
                                            src={item.image_url}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold text-ink-900 truncate">{item.name}</p>
                                        {item.selected_options && item.selected_options.length > 0 && (
                                            <p className="text-xs text-ink-400 mt-0.5 truncate">
                                                {item.selected_options.map((o) => o.option).join(', ')}
                                            </p>
                                        )}
                                        <p className="text-sm text-scorch-600 font-semibold mt-0.5">
                                            ${item.unit_price.toFixed(2)}
                                        </p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <button
                                                type="button"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="flex h-7 w-7 items-center justify-center rounded-full border border-ink-200 text-ink-600 hover:bg-ink-50 transition-colors"
                                            >
                                                <Minus className="h-3.5 w-3.5" />
                                            </button>
                                            <span className="text-sm font-semibold text-ink-900 w-4 text-center">
                                                {item.quantity}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="flex h-7 w-7 items-center justify-center rounded-full border border-ink-200 text-ink-600 hover:bg-ink-50 transition-colors"
                                            >
                                                <Plus className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        aria-label="Remove item"
                                        onClick={() => removeItem(item.id)}
                                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {items.length > 0 && (
                        <div className="border-t border-ink-200 px-6 py-5 space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-ink-500">Subtotal</span>
                                <span className="text-lg font-bold text-ink-900">${subtotal.toFixed(2)}</span>
                            </div>
                            <button type="button" className="btn-primary w-full py-3.5">
                                Checkout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}