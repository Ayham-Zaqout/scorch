"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { cartSubtotal } from "@/lib/cartPricing";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "scorch-cart";

export function computeUnitPrice(basePrice, selectedOptions = []) {
    const extra = selectedOptions.reduce((sum, opt) => sum + (Number(opt.modifier) || 0), 0);
    return Number(basePrice) + extra;
}

function readStoredCart() {
    if (typeof window === "undefined") return [];
    try {
        const raw = window.localStorage.getItem(CART_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    const [isCartOpen, setIsCartOpen] = useState(false);
    // Start empty; hydrate from localStorage after mount to avoid SSR mismatch.
    const [items, setItems] = useState([]);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        setItems(readStoredCart());
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!hydrated) return;
        try {
            window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
        } catch {
            // storage might be unavailable (private mode); ignore
        }
    }, [items, hydrated]);

    const openCart = useCallback(() => setIsCartOpen(true), []);
    const closeCart = useCallback(() => setIsCartOpen(false), []);

    const addItem = (newItem) => {
        setItems((prev) => {
            const existingIndex = prev.findIndex(
                (i) =>
                    i.productId === newItem.productId &&
                    i.special_instructions === (newItem.special_instructions || "") &&
                    JSON.stringify([...(i.optionIds || [])].sort()) ===
                        JSON.stringify([...(newItem.optionIds || [])].sort())
            );
            if (existingIndex > -1) {
                const updated = [...prev];
                updated[existingIndex] = {
                    ...updated[existingIndex],
                    quantity: Math.min(99, updated[existingIndex].quantity + newItem.quantity),
                };
                return updated;
            }
            const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
            return [...prev, { ...newItem, id }];
        });
        setIsCartOpen(true);
    };

    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) {
            removeItem(id);
            return;
        }
        setItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
    };

    const removeItem = (id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const clearCart = () => {
        setItems([]);
    };

    // Display estimate only (summed in cents); the server prices the real order.
    const subtotal = cartSubtotal(items);
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                isCartOpen,
                openCart,
                closeCart,
                items,
                addItem,
                updateQuantity,
                removeItem,
                clearCart,
                replaceItems: setItems,
                subtotal,
                totalItems,
                hydrated,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}