"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import Image from "next/image";

import { menu } from "@/data/menu";
import { optionGroups } from "@/data/options";
import ItemOptions from "@/components/ItemOptions";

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



    useEffect(() => {

        if (!slug) return;
        setLoading(true);

        const localItem = menu.find(
            (i) => i.slug === slug
        );

        if (!localItem) {
            setLoading(false);
            return;
        }

        setItem(localItem);
        const mappedOptions = [];

        if (localItem.option_groups && localItem.option_groups.length > 0) {
            localItem.option_groups.forEach((groupKey) => {
                const grp = optionGroups[groupKey];

                if (grp) {
                    grp.choices.forEach((choice) => {
                        mappedOptions.push({
                            id: choice.id, group_name: grp.label, group_type: grp.type, option_name: choice.label, price_modifier: choice.price, is_default: choice.default || false,
                        });
                    });
                }
            });
        }

        setOptions(mappedOptions);

        const defaults = mappedOptions
            .filter((o) => o.is_default)
            .map((o) => ({
                group: o.group_name,
                option: o.option_name,
                modifier:
                    Number(o.price_modifier),
            }));
        setSelected(defaults);
        setLoading(false);
    }, [slug]);

    const toggleOption = (opt) => {
        setSelected((prev) => {
            if (opt.group_type === "single") {
                const filtered = prev.filter(
                    (p) =>
                        p.group !== opt.group_name
                );
                return [
                    ...filtered,
                    {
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

            return [
                ...prev,
                {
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

    const unitPrice = basePrice + modifierTotal;
    const totalPrice = unitPrice * quantity;

    if (loading) {
        return (
            <div className="pt-24 min-h-screen flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Flame className="h-12 w-12 text-scorch-500" />
                    <p className="text-ink-400">Loading...</p>
                </div>
            </div>
        );
    }

    if (!item) {
        return (
            <div className="pt-24 min-h-screen flex flex-col items-center justify-center gap-6">
                <h1 className="font-display text-6xl text-ink-900">
                    NOT FOUND
                </h1>
                <p className="text-ink-500">
                    This item doesn&apos;t exist or is no longer available.
                </p>
                <Link href="/menu" className="btn-primary">
                    Back to Menu
                </Link>
            </div>
        );
    }
    return (
        <div className="pt-24 pb-20 bg-ink-50 min-h-screen">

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
                                    src={item.image_url}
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
                                        <span
                                            key={tag}
                                            className={`chip ${tag === "spicy"
                                                ? "bg-scorch-500 text-white"
                                                : tag === "new"
                                                    ? "bg-ember-400 text-ink-900"
                                                    : tag === "signature"
                                                        ? "bg-ink-900 text-white"
                                                        : "bg-white/90 text-ink-700"
                                                }`}>
                                            {tag === "spicy" && (
                                                <Flame className="h-3 w-3" />
                                            )}
                                            {tag.toUpperCase()}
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
                                ${basePrice.toFixed(2)}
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
                            <div className="flex items-center gap-1.5 rounded-full bg-ink-100 border border-ink-200 px-3 py-1.5">
                                <Clock className="h-4 w-4 text-ink-500" />
                                <span className="text-sm text-ink-600 font-medium">
                                    ~15 min prep
                                </span>
                            </div>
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
                                    <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                        className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-ink-100 text-ink-600 transition-colors">
                                        <Minus className="h-4 w-4" />
                                    </button>

                                    <span className="w-8 text-center text-lg font-bold text-ink-900">
                                        {quantity}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity((q) => q + 1)
                                        }
                                        className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-ink-100 text-ink-600 transition-colors"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>

                                </div>

                                <button
                                    type="button"
                                    className="btn-primary flex-1 py-4 text-lg justify-center">
                                    <ShoppingBag className="h-5 w-5" />
                                    Add to Cart
                                    <span className="ml-2 font-bold">
                                        ${totalPrice.toFixed(2)}
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}