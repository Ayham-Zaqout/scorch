"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
    Flame,
    MapPin,
    Store,
    Truck,
    User,
    Mail,
    Phone,
    StickyNote,
    ShoppingBag,
    ArrowRight,
} from "lucide-react";

import { getLocations } from "@/api/locations";
import { createOrder } from "@/api/orders";
import { getProductBySlug } from "@/api/products";
import { useCart } from "@/context/CartContext";
import { reconcileLine } from "@/lib/cartPricing";
import { apiErrorMessage, formatPrice, lineTotal } from "@/lib/format";

export default function CheckoutPage() {
    const router = useRouter();
    const { items, subtotal, totalItems, clearCart, replaceItems, removeItem, hydrated } = useCart();

    // Result of comparing the saved cart with the live catalogue.
    const [checking, setChecking] = useState(false);
    const [cartNotes, setCartNotes] = useState([]);
    const [unavailableIds, setUnavailableIds] = useState([]);
    const [checkFailed, setCheckFailed] = useState(false);
    const checkedOnce = useRef(false);

    // Re-reads every product in the cart from the server. Returns true when the
    // cart is clean (nothing changed, nothing unavailable).
    const checkCart = useCallback(
        async (lines) => {
            setChecking(true);
            setCheckFailed(false);
            try {
                const slugs = [...new Set(lines.map((l) => l.slug).filter(Boolean))];
                const products = {};
                await Promise.all(
                    slugs.map(async (slug) => {
                        try {
                            products[slug] = await getProductBySlug(slug);
                        } catch (e) {
                            if (e?.response?.status === 404) products[slug] = null;
                            else throw e;
                        }
                    }),
                );

                const notes = [];
                const blocked = [];
                const next = lines.map((line) => {
                    const result = reconcileLine(line, line.slug ? products[line.slug] : null);
                    notes.push(...result.notes);
                    if (result.status === "unavailable") blocked.push(line.id);
                    return result.item;
                });

                const changed = next.some((line, i) => line !== lines[i]);
                if (changed) replaceItems(next);
                setCartNotes(notes);
                setUnavailableIds(blocked);
                return notes.length === 0;
            } catch {
                // Could not verify (offline / server down): let the customer try,
                // the server still prices the order and rejects anything invalid.
                setCheckFailed(true);
                return true;
            } finally {
                setChecking(false);
            }
        },
        [replaceItems],
    );

    useEffect(() => {
        if (!hydrated || checkedOnce.current || items.length === 0) return;
        checkedOnce.current = true;
        checkCart(items);
    }, [hydrated, items, checkCart]);

    const [locations, setLocations] = useState([]);
    const [loadingLocations, setLoadingLocations] = useState(true);

    const [form, setForm] = useState({
        locationId: "",
        fulfillmentType: "PICKUP",
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        notes: "",
        addressStreet: "",
        addressCity: "",
        addressBuilding: "",
    });

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const submittingRef = useRef(false);
    const errorRef = useRef(null);

    useEffect(() => {
        if (error) errorRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }, [error]);

    useEffect(() => {
        let isMounted = true;
        async function loadLocations() {
            try {
                const data = await getLocations();
                if (!isMounted) return;
                const openLocations = (Array.isArray(data) ? data : []).filter(
                    (l) => l.isOpen !== false
                );
                setLocations(openLocations);
                if (openLocations.length > 0) {
                    setForm((prev) => ({
                        ...prev,
                        locationId: prev.locationId || openLocations[0].id,
                    }));
                }
            } catch (e) {
                // API error handled by empty state
            } finally {
                if (isMounted) setLoadingLocations(false);
            }
        }
        loadLocations();
        return () => {
            isMounted = false;
        };
    }, []);

    const selectedLocation = useMemo(
        () => locations.find((l) => l.id === form.locationId),
        [locations, form.locationId]
    );

    const isDelivery = form.fulfillmentType === "DELIVERY";

    const updateField = (field) => (event) => {
        setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

    const validate = () => {
        if (!form.locationId) return "Please choose a location.";
        if (!form.customerName.trim()) return "Name is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customerEmail.trim()))
            return "A valid email is required.";
        if (!form.customerPhone.trim()) return "Phone number is required.";
        if (isDelivery && !form.addressStreet.trim())
            return "Street address is required for delivery.";
        return "";
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        // A ref (not state) blocks a second tap before React re-renders.
        if (submittingRef.current) return;
        setError("");
        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }
        if (unavailableIds.length > 0) {
            setError("Please remove the unavailable items from your cart first.");
            return;
        }

        // Final check right before ordering: if anything changed since the
        // customer last looked, show them instead of charging a new price.
        if (!(await checkCart(items))) {
            setError("Some items or prices changed. Please review your cart, then place the order again.");
            return;
        }

        const payload = {
            locationId: form.locationId,
            fulfillmentType: form.fulfillmentType,
            customerName: form.customerName.trim(),
            customerEmail: form.customerEmail.trim(),
            customerPhone: form.customerPhone.trim(),
            notes: form.notes.trim() || null,
            items: items.map((item) => ({
                productId: item.productId,
                quantity: item.quantity,
                optionIds: item.optionIds || [],
                specialInstructions: item.special_instructions || null,
            })),
        };

        if (isDelivery) {
            payload.deliveryAddress = {
                street: form.addressStreet.trim(),
                city: form.addressCity.trim(),
                building: form.addressBuilding.trim(),
            };
        }

        try {
            submittingRef.current = true;
            setSubmitting(true);
            const order = await createOrder(payload);
            clearCart();
            router.push(`/track?order=${encodeURIComponent(order.orderNumber)}`);
        } catch (e) {
            // Never claim success here: the order only exists once the server accepted it.
            setError(
                apiErrorMessage(e, "Your order could not be placed. Nothing was charged; please try again."),
            );
            submittingRef.current = false;
            setSubmitting(false);
        }
    };

    if (hydrated && items.length === 0 && !submitting) {
        return (
            <div className="pt-24 pb-20 bg-ink-50 min-h-dvh">
                <div className="container-sc flex flex-col items-center justify-center gap-6 text-center py-20">
                    <Flame className="h-12 w-12 text-scorch-500" />
                    <h1 className="font-display text-5xl tracking-wide text-ink-900">
                        YOUR CART IS EMPTY
                    </h1>
                    <p className="text-ink-500 max-w-md">
                        Add some delicious items to your cart before checking out.
                    </p>
                    <Link href="/menu" className="btn-primary">
                        <ShoppingBag className="h-4 w-4" />
                        Browse Menu
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 bg-ink-50 min-h-dvh">
            <div className="container-sc">
                <div className="flex items-center gap-2 mb-4">
                    <Flame className="h-5 w-5 text-scorch-500" />
                    <span className="text-eyebrow">Checkout</span>
                </div>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-wide text-ink-900 leading-none mb-8">
                    COMPLETE YOUR <span className="text-gradient-scorch">ORDER</span>
                </h1>

                <form onSubmit={handleSubmit} className="grid lg:grid-cols-5 gap-8">
                    {/* Details */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="card p-6 space-y-5">
                            <h3 className="font-bold text-ink-900">1. Location &amp; Type</h3>

                            <div>
                                <label htmlFor="locationId" className="text-xs font-semibold uppercase tracking-wider text-ink-600 block mb-2">
                                    <MapPin className="inline h-3.5 w-3.5 mr-1" />
                                    Choose Location
                                </label>
                                {loadingLocations ? (
                                    <div className="input-sc opacity-60">Loading locations...</div>
                                ) : locations.length === 0 ? (
                                    <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                                        No locations are currently open. Please try again later.
                                    </div>
                                ) : (
                                    <select
                                        id="locationId"
                                        name="locationId"
                                        value={form.locationId}
                                        onChange={updateField("locationId")}
                                        className="input-sc"
                                        required
                                    >
                                        {locations.map((location) => (
                                            <option key={location.id} value={location.id}>
                                                {location.name} — {location.addressLine}, {location.city}
                                            </option>
                                        ))}
                                    </select>
                                )}
                            </div>

                            <div>
                                <label className="text-xs font-semibold uppercase tracking-wider text-ink-500 block mb-2">
                                    Order Type
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        aria-pressed={!isDelivery}
                                        onClick={() =>
                                            setForm((prev) => ({ ...prev, fulfillmentType: "PICKUP" }))
                                        }
                                        className={`flex items-center justify-center gap-2 rounded-2xl border p-4 font-semibold transition-colors duration-300 ${
                                            !isDelivery
                                                ? "border-scorch-400 bg-scorch-50 text-ink-900"
                                                : "border-ink-200 bg-white text-ink-600 hover:bg-ink-50"
                                        }`}
                                    >
                                        <Store className="h-5 w-5 text-scorch-500" />
                                        Pickup
                                    </button>
                                    <button
                                        type="button"
                                        aria-pressed={isDelivery}
                                        onClick={() =>
                                            setForm((prev) => ({ ...prev, fulfillmentType: "DELIVERY" }))
                                        }
                                        className={`flex items-center justify-center gap-2 rounded-2xl border p-4 font-semibold transition-colors duration-300 ${
                                            isDelivery
                                                ? "border-scorch-400 bg-scorch-50 text-ink-900"
                                                : "border-ink-200 bg-white text-ink-600 hover:bg-ink-50"
                                        }`}
                                    >
                                        <Truck className="h-5 w-5 text-scorch-500" />
                                        Delivery
                                    </button>
                                </div>
                            </div>

                            {isDelivery && (
                                <div className="space-y-4 rounded-2xl border border-ink-200 bg-white p-4">
                                    <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                                        Delivery Address
                                    </h4>
                                    <input
                                        type="text"
                                        value={form.addressStreet}
                                        onChange={updateField("addressStreet")}
                                        placeholder="Street address *"
                                        aria-label="Street address"
                                        name="street"
                                        autoComplete="address-line1"
                                        dir="auto"
                                        className="input-sc"
                                        required={isDelivery}
                                    />
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            value={form.addressBuilding}
                                            onChange={updateField("addressBuilding")}
                                            placeholder="Building / Floor / Apt"
                                            aria-label="Building, floor or apartment"
                                            autoComplete="address-line2"
                                            dir="auto"
                                            className="input-sc"
                                        />
                                        <input
                                            type="text"
                                            value={form.addressCity}
                                            onChange={updateField("addressCity")}
                                            placeholder="City"
                                            aria-label="City"
                                            autoComplete="address-level2"
                                            dir="auto"
                                            className="input-sc"
                                        />
                                    </div>
                                </div>
                            )}

                            {selectedLocation && (
                                <div className="rounded-2xl bg-ink-50 border border-ink-200 p-3 text-xs text-ink-500">
                                    Pickup/delivery from:{" "}
                                    <span className="font-semibold text-ink-700">
                                        {selectedLocation.name}
                                    </span>{" "}
                                    · {selectedLocation.addressLine}, {selectedLocation.city} ·{" "}
                                    {selectedLocation.phone}
                                </div>
                            )}
                        </div>

                        <div className="card p-6 space-y-5">
                            <h3 className="font-bold text-ink-900">2. Your Details</h3>

                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
                                <input
                                    type="text"
                                    value={form.customerName}
                                    onChange={updateField("customerName")}
                                    placeholder="Full name *"
                                    aria-label="Full name"
                                    name="name"
                                    autoComplete="name"
                                    dir="auto"
                                    enterKeyHint="next"
                                    className="input-sc pl-11"
                                    maxLength={160}
                                    required
                                />
                            </div>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
                                <input
                                    type="email"
                                    value={form.customerEmail}
                                    onChange={updateField("customerEmail")}
                                    placeholder="Email address *"
                                    aria-label="Email address"
                                    name="email"
                                    autoComplete="email"
                                    inputMode="email"
                                    dir="ltr"
                                    enterKeyHint="next"
                                    className="input-sc pl-11"
                                    maxLength={254}
                                    required
                                />
                            </div>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
                                <input
                                    type="tel"
                                    value={form.customerPhone}
                                    onChange={updateField("customerPhone")}
                                    placeholder="Phone number *"
                                    aria-label="Phone number"
                                    name="tel"
                                    autoComplete="tel"
                                    inputMode="tel"
                                    dir="ltr"
                                    enterKeyHint="next"
                                    className="input-sc pl-11"
                                    maxLength={30}
                                    required
                                />
                            </div>
                            <div className="relative">
                                <StickyNote className="absolute left-4 top-4 h-4 w-4 text-ink-500" />
                                <textarea
                                    value={form.notes}
                                    onChange={updateField("notes")}
                                    placeholder="Order notes (optional)"
                                    aria-label="Order notes"
                                    dir="auto"
                                    rows={3}
                                    className="input-sc pl-11 resize-none"
                                    maxLength={500}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-2">
                        <div className="card overflow-hidden lg:sticky lg:top-24">
                            <div className="p-5 border-b border-ink-200 flex items-center justify-between">
                                <h3 className="font-bold text-ink-900">Order Summary</h3>
                                <span className="chip bg-scorch-50 text-scorch-600">
                                    <ShoppingBag className="h-3.5 w-3.5" />
                                    {totalItems}
                                </span>
                            </div>

                            <div className="p-5 space-y-4 max-h-72 overflow-y-auto">
                                {items.map((item) => (
                                    <div key={item.id} className="flex items-start gap-3">
                                        <div className="relative h-14 w-14 shrink-0 rounded-xl overflow-hidden bg-ink-100">
                                            {item.image_url && (
                                                <Image
                                                    src={item.image_url}
                                                    alt={item.name}
                                                    fill
                                                    unoptimized
                                                    className="object-cover"
                                                />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-ink-900 truncate">
                                                {item.quantity}× {item.name}
                                            </p>
                                            {item.selected_options?.length > 0 && (
                                                <p className="text-xs text-ink-500 truncate">
                                                    {item.selected_options.map((o) => o.option).join(", ")}
                                                </p>
                                            )}
                                            {item.special_instructions && (
                                                <p className="text-xs text-ink-500 italic truncate">
                                                    &quot;{item.special_instructions}&quot;
                                                </p>
                                            )}
                                        </div>
                                        <span className="text-sm font-semibold text-ink-700 shrink-0">
                                            {formatPrice(lineTotal(item.unit_price, item.quantity))}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="p-5 border-t border-ink-200 space-y-1.5">
                                <div className="flex justify-between text-sm">
                                    <span className="text-ink-500">Subtotal</span>
                                    <span className="text-ink-700">{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between pt-2 border-t border-ink-200">
                                    <span className="font-bold text-ink-900">Estimated total</span>
                                    <span className="font-bold text-scorch-600 text-lg">
                                        {formatPrice(subtotal)}
                                    </span>
                                </div>
                                <p className="text-[11px] text-ink-500">
                                    The final total is calculated by the restaurant when you place the order.
                                </p>

                                {cartNotes.length > 0 && (
                                    <div role="status" className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 space-y-1">
                                        {cartNotes.map((note) => (
                                            <p key={note}>{note}</p>
                                        ))}
                                        {unavailableIds.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    unavailableIds.forEach(removeItem);
                                                    setUnavailableIds([]);
                                                    setCartNotes([]);
                                                }}
                                                className="mt-1 font-semibold underline"
                                            >
                                                Remove unavailable items
                                            </button>
                                        )}
                                    </div>
                                )}
                                {checkFailed && (
                                    <p className="mt-3 text-xs text-ink-500">
                                        Could not re-check prices just now. The restaurant will confirm the final total.
                                    </p>
                                )}

                                {error && (
                                    <div ref={errorRef} role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                        {error}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={submitting || checking || loadingLocations || locations.length === 0 || unavailableIds.length > 0}
                                    className="btn-primary w-full mt-4 py-3.5 justify-center disabled:opacity-60 disabled:pointer-events-none"
                                >
                                    {submitting ? "Placing Order..." : "Place Order"}
                                    {!submitting && <ArrowRight className="h-4 w-4" />}
                                </button>
                                <p className="text-[11px] text-center text-ink-500 pt-1">
                                    Pay at pickup / delivery · Track your order right after placing it
                                </p>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

