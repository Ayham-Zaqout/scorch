"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Flame, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

import { useCart } from "@/context/CartContext";
import { formatPrice, lineTotal } from "@/lib/format";

export default function CartDrawer() {
    const { isCartOpen, closeCart, items, updateQuantity, removeItem, subtotal } = useCart();
    const panelRef = useRef(null);
    const closeRef = useRef(null);

    // Escape closes, background stops scrolling, focus moves into the drawer.
    useEffect(() => {
        if (!isCartOpen) return undefined;
        const previouslyFocused = document.activeElement;
        const onKey = (event) => event.key === "Escape" && closeCart();
        document.addEventListener("keydown", onKey);
        const { overflow } = document.body.style;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = overflow;
            previouslyFocused?.focus?.();
        };
    }, [isCartOpen, closeCart]);

    // `inert` keeps the closed drawer out of the tab order and screen readers.
    return (
        <div className={`fixed inset-0 z-60 transition-opacity duration-300 ${isCartOpen ? "opacity-100" : "pointer-events-none opacity-0"}`} inert={!isCartOpen}>
            <div className="absolute inset-0 bg-ink-900/40" onClick={closeCart} aria-hidden="true" />
            <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-label="Your cart"
                className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-elevated transition-transform duration-300 ease-in-out ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}
            >
                <div className="flex items-center justify-between border-b border-ink-200 px-5 py-4">
                    <h2 className="font-display text-2xl tracking-wide text-ink-900">Your Cart</h2>
                    <button ref={closeRef} type="button" aria-label="Close cart" onClick={closeCart} className="flex h-10 w-10 items-center justify-center rounded-full text-ink-600 hover:bg-ink-100">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {items.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                        <ShoppingBag className="h-12 w-12 text-ink-200" aria-hidden="true" />
                        <p className="font-medium text-ink-600">Your cart is empty</p>
                        <Link href="/menu" onClick={closeCart} className="btn-primary btn-sm mt-2">Browse menu</Link>
                    </div>
                ) : (
                    <ul className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-4">
                        {items.map((item) => (
                            <li key={item.id} className="flex items-start gap-3 rounded-2xl border border-ink-100 p-3">
                                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ink-100">
                                    {item.image_url ? (
                                        <Image src={item.image_url} alt="" fill sizes="64px" unoptimized={item.image_url.startsWith("http")} className="object-cover" />
                                    ) : (
                                        <Flame className="m-auto h-6 w-6 text-ink-300" />
                                    )}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-bold text-ink-900">{item.name}</p>
                                    {item.selected_options?.length > 0 && (
                                        <p className="truncate text-xs text-ink-500">{item.selected_options.map((o) => o.option).join(", ")}</p>
                                    )}
                                    {item.special_instructions && (
                                        <p dir="auto" className="truncate text-xs italic text-ink-500">&quot;{item.special_instructions}&quot;</p>
                                    )}
                                    <div className="mt-2 flex items-center justify-between">
                                        <div className="flex items-center gap-1">
                                            <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 hover:bg-ink-50">
                                                <Minus className="h-3.5 w-3.5" />
                                            </button>
                                            <span className="w-7 text-center text-sm font-semibold" aria-live="polite">{item.quantity}</span>
                                            <button type="button" aria-label={`Increase ${item.name} quantity`} disabled={item.quantity >= 99} onClick={() => updateQuantity(item.id, item.quantity + 1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 hover:bg-ink-50 disabled:opacity-40">
                                                <Plus className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                        <span className="text-sm font-semibold text-scorch-700">{formatPrice(lineTotal(item.unit_price, item.quantity))}</span>
                                    </div>
                                </div>
                                <button type="button" aria-label={`Remove ${item.name}`} onClick={() => removeItem(item.id)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-500 hover:bg-red-50 hover:text-red-600">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </li>
                        ))}
                    </ul>
                )}

                {items.length > 0 && (
                    <div className="space-y-3 border-t border-ink-200 px-5 py-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-ink-600">Subtotal</span>
                            <span className="text-lg font-bold text-ink-900">{formatPrice(subtotal)}</span>
                        </div>
                        <p className="text-xs text-ink-500">Final total is confirmed by the restaurant when you order.</p>
                        <Link href="/checkout" onClick={closeCart} className="btn-primary w-full py-3.5">Checkout</Link>
                    </div>
                )}
            </div>
        </div>
    );
}
