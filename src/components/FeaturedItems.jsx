"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Flame, ArrowRight } from "lucide-react";

import { getFeaturedProducts } from "@/api";
import { mapProduct } from "@/lib/format";
import { ProductGridSkeleton } from "@/components/Skeleton";
import ProductCard from "@/components/ProductCard";
import StateMessage from "@/components/StateMessage";

const FeaturedItems = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        setFailed(false);
        try {
            setItems((await getFeaturedProducts()).map(mapProduct));
        } catch {
            setFailed(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    // Nothing featured (or nothing loaded): hide the section rather than show a gap.
    if (!loading && !failed && items.length === 0) return null;

    return (
        <section className="bg-ink-50 py-16 sm:py-20">
            <div className="container-sc">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <span className="h-px w-8 bg-scorch-500" />
                            <Flame className="h-4 w-4 text-scorch-500" aria-hidden="true" />
                            <span className="text-eyebrow">Most Wanted</span>
                        </div>
                        <h2 className="font-display text-5xl tracking-wide text-ink-900 leading-[0.9] sm:text-6xl">
                            FAN FAVORITES
                        </h2>
                    </div>

                    <Link href="/menu" className="btn-ghost group shrink-0 border border-ink-200 hover:border-scorch-300 hover:text-scorch-600">
                        View all
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                </div>

                {loading ? (
                    <ProductGridSkeleton count={4} />
                ) : failed ? (
                    <StateMessage error title="Couldn't load our favorites" onRetry={load}>
                        Please check your connection and try again.
                    </StateMessage>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {items.slice(0, 8).map((item) => (
                            <ProductCard key={item.id} item={item} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default FeaturedItems;
