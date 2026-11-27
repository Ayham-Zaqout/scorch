'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Flame, ArrowRight, UtensilsCrossed, Drumstick, Soup, GlassWater, CupSoda, Cookie } from 'lucide-react';

import { getCategories } from '@/api';
import StateMessage from '@/components/StateMessage';
import { CategorySkeleton } from '@/components/Skeleton';

const iconMap = {
    burgers: UtensilsCrossed,
    chicken: Drumstick,
    sides: Soup,
    shakes: GlassWater,
    drinks: CupSoda,
    desserts: Cookie,
};

export default function Categories() {
    const [categoriesList, setCategoriesList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        setFailed(false);
        try {
            const cats = await getCategories();
            setCategoriesList(
                cats.map((cat) => ({
                    ...cat,
                    icon: iconMap[cat.slug] || UtensilsCrossed,
                    image: cat.imageUrl || `/images/categories/category-${cat.slug}.avif`,
                })),
            );
        } catch {
            setFailed(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    return (
        <section className="py-16 sm:py-20 bg-ink-50">
            <div className="container-sc">
                <div className="mb-12">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="h-px w-8 bg-scorch-500" />
                        <Flame className="h-4 w-4 text-scorch-500" />
                        <span className="text-eyebrow">Explore</span>
                    </div>
                    <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-wide text-ink-900 leading-[0.9]">
                        PICK YOUR FIRE
                    </h2>
                    <p className="text-ink-500 mt-5 text-lg leading-relaxed max-w-2xl">
                        From smashed burgers to hand-spun shakes, every category brings the heat.
                    </p>
                </div>

                {loading ? (
                    <CategorySkeleton />
                ) : failed ? (
                    <StateMessage error title="Couldn't load categories" onRetry={load}>
                        Please check your connection and try again.
                    </StateMessage>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                        {categoriesList.map((cat) => {
                            const Icon = cat.icon || UtensilsCrossed;
                            return (
                                <Link
                                    key={cat.slug}
                                    href={`/menu?cat=${cat.slug}`}
                                    className="group relative flex flex-col overflow-hidden rounded-3xl bg-ink-900 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 aspect-3/4"
                                >
                                    <div className="absolute inset-0">
                                        {cat.image ? (
                                            <Image
                                                src={cat.image}
                                                alt=""
                                                fill
                                                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                                                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                                unoptimized={cat.image.startsWith('http')}
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-ink-800 flex items-center justify-center">
                                                <Icon className="h-10 w-10 text-white/30" />
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-linear-to-t from-ink-950/90 via-ink-950/30 to-ink-950/10" />
                                        <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10 group-hover:ring-white/20 transition-all duration-300" />
                                    </div>

                                    <div className="relative flex flex-1 flex-col items-center justify-end p-5 text-center">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 mb-3 group-hover:scale-110 group-hover:bg-white/25 transition-all duration-300">
                                            <Icon className="h-7 w-7 text-white" />
                                        </div>
                                        <span className="font-display text-xl tracking-wide text-white block leading-none">
                                            {cat.name}
                                        </span>
                                        <div className="flex items-center gap-1 mt-3 text-xs font-bold text-scorch-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                            Explore
                                            <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}

                <div className="flex justify-center mt-10">
                    <Link href="/menu" className="btn-secondary group">
                        Browse Full Menu
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
