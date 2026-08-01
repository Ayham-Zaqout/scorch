import Image from "next/image";
import Link from "next/link";
import { Flame, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { featuredItems } from "@/data/featuredItems";

const FeaturedItems = () => {
    return (
        <section className="relative overflow-hidden bg-ink-50 py-24">
            <div className="container-sc relative">
                <div className="mb-12 flex items-end justify-between gap-6 flex-wrap">
                    <div>
                        <div className="mb-4 flex items-center gap-2">
                            <span className="h-px w-8 bg-scorch-500" />
                            <Flame className="h-4 w-4 text-scorch-500" />
                            <span className="text-eyebrow">Most Wanted</span>
                        </div>

                        <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-wide text-ink-900 leading-[0.9]">
                            FAN FAVORITES
                        </h2>

                        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-500">
                            The dishes that built our reputation. Tried, tested, and obsessed
                            over.
                        </p>
                    </div>

                    <Link
                        href="/menu"
                        className="btn-ghost group mb-10 shrink-0 border border-ink-200 transition-colors duration-300 hover:border-scorch-300 hover:text-scorch-600"
                    >
                        View All
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {featuredItems.map((item, index) => (
                        <Link
                            key={item.id}
                            href={`/menu/${item.slug}`}
                            className={`group overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-scorch-300 hover:shadow-card-hover ${index >= 4 ? "hidden sm:block" : ""
                                }`}
                        >
                            <div className="relative aspect-4/3 overflow-hidden bg-ink-100">
                                <Image
                                    src={item.image_url}
                                    alt={item.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    unoptimized
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                {item.tags?.length > 0 && (
                                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                                        {item.tags.slice(0, 2).map((tag) => (
                                            <span
                                                key={tag}
                                                className={`chip text-xs shadow-soft ${tag === 'spicy'
                                                    ? 'bg-scorch-500 text-white'
                                                    : tag === 'new'
                                                        ? 'bg-ember-400 text-ink-900'
                                                        : tag === 'signature'
                                                            ? 'bg-ink-900 text-white'
                                                            : tag === 'vegan' || tag === 'vegetarian'
                                                                ? 'bg-green-600 text-white'
                                                                : 'bg-white/90 text-ink-700'
                                                    }`}
                                            >
                                                {tag.toUpperCase()}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div className="absolute bottom-3 right-3 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-white text-scorch-500 opacity-0 shadow-card transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                    <ArrowUpRight className="h-5 w-5" />
                                </div>
                            </div>

                            <div className="flex flex-1 flex-col p-5">
                                <div className="mb-2 flex items-start justify-between gap-3">
                                    <h3 className="text-lg font-bold text-ink-900 transition-colors duration-300 group-hover:text-scorch-600">
                                        {item.name}
                                    </h3>

                                    <span className="text-lg font-bold text-scorch-600">
                                        ${item.price.toFixed(2)}
                                    </span>
                                </div>

                                <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-ink-500">
                                    {item.description}
                                </p>

                                <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-3">
                                    <span className="text-xs text-ink-400">
                                        {item.calories ? `${item.calories} cal` : ""}
                                    </span>

                                    <span className="flex items-center gap-1 text-sm font-semibold text-scorch-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                        <Plus className="h-4 w-4" />
                                        Add to Order
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedItems;