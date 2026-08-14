"use client";

import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function computeUnitPrice(basePrice, selectedOptions = []) {
    const extra = selectedOptions.reduce((sum, opt) => sum + (Number(opt.modifier) || 0), 0);
    return Number(basePrice) + extra;
}

const defaultItems = [
    {
        id: "1",
        menu_item_id: "1",
        name: "Double Fire Burger",
        image_url: "/images/menu/chocolate-chip-cookies.avif",
        quantity: 2,
        unit_price: 12.5,
        selected_options: [
            { option: "Extra Cheese" },
            { option: "Bacon" },
        ],
        special_instructions: "No onions",
    },
    {
        id: "2",
        menu_item_id: "2",
        name: "Orange Juice",
        image_url: "/images/menu/buffalo-wings.avif",
        quantity: 1,
        unit_price: 5,
        selected_options: [
            { option: "Large Size" },
        ],
        special_instructions: "",
    },
];

export function CartProvider({ children }) {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [items, setItems] = useState(defaultItems);

    const openCart = () => setIsCartOpen(true);
    const closeCart = () => setIsCartOpen(false);

    const addItem = (newItem) => {
        setItems((prev) => {
            const existingIndex = prev.findIndex(
                (i) => (i.menu_item_id && i.menu_item_id === newItem.menu_item_id) || i.name === newItem.name
            );
            if (existingIndex > -1) {
                const updated = [...prev];
                updated[existingIndex] = {
                    ...updated[existingIndex],
                    quantity: updated[existingIndex].quantity + newItem.quantity,
                };
                return updated;
            }
            return [...prev, { ...newItem, id: String(Date.now()) }];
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

    const subtotal = items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);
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
                subtotal,
                totalItems,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}