"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import Image from "next/image";

import { getProductBySlug } from "@/api";
import { formatPrice, lineTotal, mapProduct } from "@/lib/format";
import { tagConfig, tagStyle } from "@/data/tags";
import StateMessage from "@/components/StateMessage";
import ItemOptions from "@/components/ItemOptions";
import { useCart } from "@/context/CartContext";

import {
    Flame,
    Plus,
    Minus,
    ArrowLeft,
    ShoppingBag,
    Clock,
} from "lucide-react";


export default function ItemDetail({ params: paramsPromise }) {

    const params = use(paramsPromise);
    const slug = params.slug;


    const [item, setItem] = useState(null);
    const [options, setOptions] = useState([]);
    const [loading, setLoading] = useState(true);

    const [quantity, setQuantity] = useState(1);
    const [selected, setSelected] = useState([]);
    const [instructions, setInstructions] = useState("");
    const [added, setAdded] = useState(false);
    const [failed, setFailed] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);

    const { addItem } = useCart();



    useEffect(() => {

        if (!slug) return;
        setLoading(true);
        setFailed(false);
        let isMounted = true;

        async function fetchDetail() {
            let fetchedItem = null;
            let mappedOptions = [];

            try {
                const apiRes = await getProductBySlug(slug);
                if (apiRes && apiRes.id) {
                    fetchedItem = mapProduct(apiRes);

                    if (apiRes.optionGroups && apiRes.optionGroups.length > 0) {
                        apiRes.optionGroups.forEach((og) => {
                            const grp = og.optionGroup || og;
                            if (grp && grp.options) {
                                grp.options.forEach((opt) => {
                                    mappedOptions.push({
                                        id: opt.id,
                                        group_name: grp.name,
                                        group_min: Number(grp.minSelections) || 0,
                                        group_max: grp.selectionType === "SINGLE"
                                            ? 1
                                            : (grp.maxSelections ?? null),
                                        group_type: grp.selectionType === "SINGLE" ? "single" : "multiple",
                                        option_name: opt.name,
                                        price_modifier: Number(opt.priceModifier || opt.price_modifier || 0),
                                        is_default: opt.isDefault || opt.is_default || false,
                                    });
                                });
                            }
                        });
                    }
                }
            } catch (e) {
                // 404 means "no such item"; anything else is a load failure
                if (isMounted && e?.response?.status !== 404) setFailed(true);
            }

            if (!isMounted) return;

            if (fetchedItem) {
                setItem(fetchedItem);
                setOptions(mappedOptions);

                const defaults = mappedOptions
                    .filter((o) => o.is_default)
                    .map((o) => ({
                        id: o.id,
                        group: o.group_name,
                        option: o.option_name,
                        modifier: Number(o.price_modifier),
                    }));
                setSelected(defaults);
            } else {
                setItem(null);
            }
            setLoading(false);
        }

        fetchDetail();
        return () => { isMounted = false; };
    }, [slug, reloadKey]);



    const toggleOption = (opt) => {
        setSelected((prev) => {
            if (opt.group_type === "single") {
                // An optional single-choice group can be cleared by tapping the choice again.
                const alreadyChosen = prev.some((p) => p.id === opt.id);
                if (alreadyChosen && opt.group_min === 0) {
                    return prev.filter((p) => p.id !== opt.id);
                }
                const filtered = prev.filter(
                    (p) =>
                        p.group !== opt.group_name
                );
                return [
                    ...filtered,
                    {
                        id: opt.id,
                        group: opt.group_name,
                        option: opt.option_name,
                        modifier:
                            Number(opt.price_modifier),
                    },];
            }

            const exists = prev.find(
                (p) =>
                    p.group === opt.group_name &&
                    p.option === opt.option_name
            );

            if (exists) {
                return prev.filter(
                    (p) =>
                        !(
                            p.group === opt.group_name &&
                            p.option === opt.option_name
                        )
                );
            }

            const inGroup = prev.filter((p) => p.group === opt.group_name).length;
            if (opt.group_max != null && inGroup >= opt.group_max) {
                return prev; // group is full; deselect something first
            }

            return [
                ...prev,
                {
                    id: opt.id,
                    group: opt.group_name,
                    option: opt.option_name,
                    modifier:
                        Number(opt.price_modifier),

                },
            ];
        });
    };

    const isOptionSelected = (opt) => {

        return selected.some(
            (p) =>
                p.group === opt.group_name &&
                p.option === opt.option_name
        );
    };

    const groupedOptions = options.reduce((acc, opt) => {
        if (!acc[opt.group_name]) {
            acc[opt.group_name] = [];
        }

        acc[opt.group_name].push(opt);

        return acc;
    }, {});

    const basePrice = item ? Number(item.price) : 0;

    const modifierTotal = selected.reduce((sum, opt) =>
        sum + (Number(opt.modifier) || 0), 0
    );

    const unitPrice = (Math.round(basePrice * 100) + Math.round(modifierTotal * 100)) / 100;
    const totalPrice = lineTotal(unitPrice, quantity);

    // Groups the customer still has to choose from (the server enforces
    // nothing here yet, so the storefront must not let an incomplete choice through).
    const missingGroups = Object.entries(groupedOptions)
        .filter(([name, opts]) => {
            const chosen = selected.filter((s) => s.group === name).length;
            return chosen < (opts[0].group_min || 0);
        })
        .map(([name]) => name);
    const canAdd = !!item && item.is_available && missingGroups.length === 0;

    const handleAddToCart = () => {
        if (!canAdd) return;
        addItem({
            productId: item.id,
            slug: item.slug,
            name: item.name,
            image_url: item.image_url,
            quantity,
            unit_price: unitPrice,
            selected_options: selected.map((s) => ({
                option: s.option,
                modifier: Number(s.modifier) || 0,
            })),
            optionIds: selected.map((s) => s.id),
            special_instructions: instructions.trim() || "",
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    if (loading) {
        return (
            <div className="pt-24 pb-20 min-h-dvh">
                <div className="container-sc grid gap-8 lg:grid-cols-2 animate-pulse">
                    <div className="aspect-4/3 rounded-3xl bg-ink-100" />
                    <div className="space-y-4">
                        <div className="h-12 w-2/3 rounded bg-ink-200" />
                        <div className="h-5 w-full rounded bg-ink-100" />
                        <div className="h-5 w-4/5 rounded bg-ink-100" />
                    </div>
                </div>
            </div>
        );
    }

    if (failed) {
        return (
            <div className="pt-28 pb-20 min-h-dvh container-sc">
                <StateMessage error title="Couldn't load this item" onRetry={() => setReloadKey((k) => k + 1)}>
                    Please check your connection and try again.
                </StateMessage>
            </div>
        );
    }

    if (!item) {
        return (
            <div className="pt-28 pb-20 min-h-dvh container-sc">
                <StateMessage
                    title="Item not found"
                    action={<Link href="/menu" className="btn-primary btn-sm mt-1">Back to menu</Link>}
                >
                    This item doesn&apos;t exist or is no longer available.
                </StateMessage>
            </div>
        );
    }
    return (
        <div className="pt-24 pb-20 bg-ink-50 min-h-dvh">

            <div className="container-sc">

                <Link
                    href="/menu"
                    className="inline-flex items-center gap-2 text-ink-500 hover:text-scorch-600 transition-colors duration-200 mb-8 rounded-full bg-white border border-ink-200 px-4 py-2 shadow-soft"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to menu
                </Link>

                <div className="grid lg:grid-cols-2 gap-12">
                    <div className="relative">
                        <div className="relative overflow-hidden rounded-3xl aspect-4/3 shadow-elevated">
                            {item.image_url && (
                                <Image
                                    src={item.image_url || item.imageUrl} unoptimized
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            )}

                        </div>
                        {item.tags &&
                            item.tags.length > 0 && (
                                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                                    {item.tags.map((tag) => (
                                        <span key={tag} className={`chip text-xs shadow-soft ${tagStyle[tag] || tagStyle.default}`}>
                                            {tagConfig[tag]?.label || tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                    </div>
                    <div>
                        <div className="flex items-start justify-between gap-4 mb-3">
                            <h1 className="font-display text-5xl sm:text-6xl tracking-wide text-ink-900 leading-none">
                                {item.name}
                            </h1>
                            <span className="text-3xl font-bold text-scorch-600 shrink-0">
                                {formatPrice(basePrice)}
                            </span>
                        </div>

                        <p className="text-ink-600 text-lg leading-relaxed mt-4">
                            {item.description}
                        </p>

                        <div className="flex items-center gap-3 mt-5">

                            {item.calories && (
                                <div className="flex items-center gap-1.5 rounded-full bg-scorch-50 border border-scorch-100 px-3 py-1.5">

                                    <Flame className="h-4 w-4 text-scorch-500" />

                                    <span className="text-sm text-ink-700 font-medium">
                                        {item.calories} cal
                                    </span>
                                </div>
                            )}
                            {item.prep_minutes > 0 && (
                                <div className="flex items-center gap-1.5 rounded-full bg-ink-100 border border-ink-200 px-3 py-1.5">
                                    <Clock className="h-4 w-4 text-ink-500" />
                                    <span className="text-sm text-ink-600 font-medium">
                                        ~{item.prep_minutes} min prep
                                    </span>
                                </div>
                            )}
                        </div>

                        <ItemOptions
                            groupedOptions={groupedOptions}
                            toggleOption={toggleOption}
                            isOptionSelected={isOptionSelected} />

                        <div className="mt-6">
                            <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider mb-3">
                                Special Instructions
                            </h3>

                            <textarea
                                dir="auto"
                                aria-label="Special instructions"
                                value={instructions}
                                onChange={(e) => setInstructions(e.target.value)}
                                placeholder="No onions, extra crispy, well done..."
                                rows={3}
                                className="input-sc resize-none"
                                maxLength={200} />
                        </div>

                        <div className="mt-8 sticky bottom-4">
                            <div className="glass flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 rounded-3xl border border-ink-200 p-4 shadow-elevated">

                                <div className="flex items-center justify-between gap-2 rounded-full bg-white border border-ink-200 p-1.5 shadow-soft">
                                    <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                        className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-ink-100 text-ink-600 transition-colors">
                                        <Minus className="h-4 w-4" />
                                    </button>

                                    <span aria-live="polite" className="w-8 text-center text-lg font-bold text-ink-900">
                                        {quantity}
                                    </span>

                                    <button
                                        type="button"
                                        aria-label="Increase quantity"
                                        onClick={() =>
                                            setQuantity((q) => Math.min(99, q + 1))
                                        }
                                        className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-ink-100 text-ink-600 transition-colors"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>

                                </div>

                                <button
                                    type="button"
                                    onClick={handleAddToCart}
                                    disabled={!canAdd}
                                    className="btn-primary flex-1 py-4 text-lg justify-center disabled:opacity-60 disabled:pointer-events-none">
                                    <ShoppingBag className="h-5 w-5" />
                                    {!item.is_available
                                        ? "Currently unavailable"
                                        : missingGroups.length > 0
                                            ? `Choose ${missingGroups[0]}`
                                            : added ? "Added to Cart!" : "Add to Cart"}
                                    {canAdd && (
                                        <span className="ml-2 font-bold">
                                            {formatPrice(totalPrice)}
                                        </span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}