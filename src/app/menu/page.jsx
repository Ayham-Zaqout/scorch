"use client";

import React, { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
    Search,
    Flame,
    SlidersHorizontal,
    X,
    ArrowUpRight,
    Plus
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { menu } from "@/data/menu";
import { categories } from "@/data/categories";
import { tagConfig, tagStyle, filterTags } from "@/data/tags";


const tags = filterTags;

const cats = [
    { name: "All Items", slug: "all", id: null },
    ...categories.map((c) => ({
        name: c.name,
        slug: c.slug,
        id: c.id
    }))
];


function MenuContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const activeCat = searchParams.get("cat") || "all";
    const activeTag = searchParams.get("tag") || "all";
    const search = searchParams.get("q") || "";

    const catObj = cats.find(
        (cat) => cat.slug === activeCat
    );

    const searchValue = search.toLowerCase();


    function setCat(slug) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        if (slug === "all") {
            params.delete("cat");
        } else {
            params.set("cat", slug);
        }

        router.push(`/menu?${params.toString()}`, {
            scroll: false,
        });
    }


    function setTag(value) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        if (value === "all") {
            params.delete("tag");
        } else {
            params.set("tag", value);
        }

        router.push(`/menu?${params.toString()}`, {
            scroll: false,
        });
    }


    function setSearch(value) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        if (value) {
            params.set("q", value);
        } else {
            params.delete("q");
        }

        router.push(`/menu?${params.toString()}`, {
            scroll: false,
        });
    }


    const filteredMenu = menu.filter((item) => {
        const searchMatch = item.name
            .toLowerCase()
            .includes(searchValue);


        const categoryMatch =
            activeCat === "all" ||
            item.category_id === catObj?.id;


        const tagMatch =
            activeTag === "all" ||
            item.tags.includes(activeTag);


        return (
            searchMatch &&
            categoryMatch &&
            tagMatch
        );
    });


    return (
        <div className="py-20">
            <section className="relative border-b border-ink-200 bg-ink-950 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/60" />
                </div>
                <div className="container-sc relative py-20 sm:py-24">
                    <div className="flex items-center gap-2 mb-4">
                        <Flame className="h-5 w-5 text-scorch-500" />
                        <span className="text-eyebrow text-scorch-400">The Full Menu</span>
                    </div>
                    <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl tracking-wide text-white leading-none">
                        EVERYTHING&apos;S <span className="text-gradient-scorch">COOKING.</span>
                    </h1>
                    <p className="text-white/60 mt-4 text-lg max-w-xl">
                        48 items. Made to order. Pick your fire.
                    </p>
                </div>
            </section>

            <section className="sticky top-[68px] z-40 glass border-b border-ink-200 py-4">
                <div className="container-sc">
                    <div className="flex flex-col lg:flex-row gap-4">

                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-400" />
                            <input
                                type="text"
                                placeholder="Search the menu..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-white border border-ink-200 rounded-full pl-12 pr-4 py-3 text-ink-900 placeholder-ink-400 focus:outline-none focus:border-scorch-500 focus:ring-2 focus:ring-scorch-500/15 transition-colors duration-300 shadow-soft"
                            />
                            {search && (
                                <button
                                    onClick={() => setSearch('')}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 transition-colors duration-300"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                            <SlidersHorizontal className="h-4 w-4 text-ink-400 shrink-0" />
                            {tags.map((tag) => (
                                <button
                                    key={tag.value}
                                    onClick={() => setTag(tag.value)}
                                    className={`chip shrink-0 transition-colors duration-300 ${activeTag === tag.value
                                        ? 'bg-scorch-500 text-white'
                                        : 'bg-white border border-ink-200 text-ink-600 hover:bg-ink-100'
                                        }`}
                                >
                                    {tag.icon && <tag.icon className="h-3 w-3" />}
                                    {tag.label}
                                </button>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            <section className="py-6 bg-ink-50">
                <div className="container-sc">
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                        {cats.map((cat) => (
                            <button
                                key={cat.slug}
                                onClick={() => setCat(cat.slug)}
                                className={`chip shrink-0 transition-colors duration-300 ${activeCat === cat.slug
                                    ? 'bg-scorch-500 text-white'
                                    : 'bg-white border border-ink-200 text-ink-600 hover:bg-ink-100'
                                    }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-ink-50 pb-16">
                <p className="container-sc text-sm text-ink-500 mb-6">
                    {filteredMenu.length} item{filteredMenu.length !== 1 ? 's' : ''}
                </p>
                <div className="container-sc grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredMenu.map((item) => (
                        <Link
                            key={item.id}
                            href={`/menu/${item.slug}`}
                            className="group overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-scorch-300 hover:shadow-card-hover"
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

                                {item.tags.length > 0 && (
                                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                                        {item.tags.slice(0, 2).map((tag) => {
                                            const config = tagConfig[tag];
                                            const Icon = config?.icon;
                                            const style = tagStyle[tag] || tagStyle.default;
                                            return (
                                                <span key={tag} className={`chip text-xs shadow-soft ${style}`}>
                                                    {Icon && <Icon className="h-3 w-3" />}
                                                    {config?.label || tag}
                                                </span>
                                            );
                                        })}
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
                                        ${item.price}
                                    </span>
                                </div>

                                <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-ink-500">
                                    {item.description}
                                </p>

                                <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-3">
                                    <span className="text-xs text-ink-400">
                                        {item.calories ? `${item.calories} cal` : ''}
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
            </section>

        </div>
    );
}


export default MenuContent