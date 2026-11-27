"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, Flame, SlidersHorizontal, X } from "lucide-react";

import { filterTags } from "@/data/tags";
import { getCategories, getProducts } from "@/api";
import { mapProduct } from "@/lib/format";
import { ProductGridSkeleton } from "@/components/Skeleton";
import ProductCard from "@/components/ProductCard";
import StateMessage from "@/components/StateMessage";

const chipClass = (active) =>
    `chip shrink-0 transition-colors duration-300 ${
        active ? "bg-scorch-600 text-white" : "bg-white border border-ink-200 text-ink-700 hover:bg-ink-100"
    }`;

export default function MenuContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const activeCat = searchParams.get("cat") || "all";
    const activeTag = searchParams.get("tag") || "all";

    const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");
    const [categories, setCategories] = useState([]);
    const [menuList, setMenuList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        setFailed(false);
        try {
            const [cats, prods] = await Promise.all([getCategories(), getProducts()]);
            setCategories(cats);
            setMenuList(prods.map(mapProduct));
        } catch {
            setFailed(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    const catId = categories.find((c) => c.slug === activeCat)?.id;

    function setParam(key, value) {
        const params = new URLSearchParams(searchParams.toString());
        if (value === "all") params.delete(key);
        else params.set(key, value);
        const query = params.toString();
        router.replace(query ? `/menu?${query}` : "/menu", { scroll: false });
    }

    const filteredMenu = useMemo(() => {
        const term = searchTerm.toLowerCase().trim();
        return menuList.filter(
            (item) =>
                (!term || item.name.toLowerCase().includes(term)) &&
                (activeCat === "all" || item.category_id === catId || item.category_slug === activeCat) &&
                (activeTag === "all" || item.tags.includes(activeTag)),
        );
    }, [menuList, searchTerm, activeCat, activeTag, catId]);

    const hasFilters = searchTerm || activeCat !== "all" || activeTag !== "all";
    const clearFilters = () => {
        setSearchTerm("");
        router.replace("/menu", { scroll: false });
    };

    return (
        <div className="pt-16">
            <section className="border-b border-ink-200 bg-ink-950">
                <div className="container-sc py-10 sm:py-14">
                    <div className="mb-3 flex items-center gap-2">
                        <Flame className="h-5 w-5 text-scorch-400" aria-hidden="true" />
                        <span className="text-eyebrow text-scorch-300">The Full Menu</span>
                    </div>
                    <h1 className="font-display text-5xl leading-none tracking-wide text-white sm:text-6xl">
                        EVERYTHING&apos;S <span className="text-gradient-scorch">COOKING.</span>
                    </h1>
                </div>
            </section>

            <section className="sticky top-16 z-30 border-b border-ink-200 glass py-3">
                <div className="container-sc space-y-3">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" aria-hidden="true" />
                            <input
                                type="search"
                                enterKeyHint="search"
                                aria-label="Search the menu"
                                placeholder="Search the menu"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                dir="auto"
                                className="input-sc rounded-full pl-12 pr-11 shadow-soft"
                            />
                            {searchTerm && (
                                <button
                                    type="button"
                                    aria-label="Clear search"
                                    onClick={() => setSearchTerm("")}
                                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>

                        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto" role="group" aria-label="Dietary and style filters">
                            <SlidersHorizontal className="h-4 w-4 shrink-0 text-ink-500" aria-hidden="true" />
                            {filterTags.map((tag) => (
                                <button key={tag.value} type="button" aria-pressed={activeTag === tag.value} onClick={() => setParam("tag", tag.value)} className={chipClass(activeTag === tag.value)}>
                                    {tag.icon && <tag.icon className="h-3 w-3" aria-hidden="true" />}
                                    {tag.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="no-scrollbar flex items-center gap-2 overflow-x-auto" role="group" aria-label="Categories">
                        {[{ name: "All items", slug: "all" }, ...categories].map((cat) => (
                            <button key={cat.slug} type="button" aria-pressed={activeCat === cat.slug} onClick={() => setParam("cat", cat.slug)} className={chipClass(activeCat === cat.slug)}>
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-ink-50 py-8">
                <div className="container-sc">
                    {loading ? (
                        <ProductGridSkeleton count={8} />
                    ) : failed ? (
                        <StateMessage error title="Couldn't load the menu" onRetry={load}>
                            Please check your connection and try again.
                        </StateMessage>
                    ) : filteredMenu.length === 0 ? (
                        <StateMessage
                            title={menuList.length === 0 ? "The menu is empty right now" : "Nothing matches your filters"}
                            action={hasFilters && <button type="button" onClick={clearFilters} className="btn-secondary btn-sm mt-1">Clear filters</button>}
                        >
                            {menuList.length === 0 ? "Please check back soon." : "Try a different search or category."}
                        </StateMessage>
                    ) : (
                        <>
                            <p className="mb-5 text-sm text-ink-600" aria-live="polite">
                                {filteredMenu.length} item{filteredMenu.length !== 1 ? "s" : ""}
                            </p>
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                {filteredMenu.map((item, i) => (
                                    <ProductCard key={item.id} item={item} priority={i < 4} />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>
        </div>
    );
}
