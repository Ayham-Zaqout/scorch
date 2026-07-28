"use client";

import { Flame, ArrowRight, MapPin, Star, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden">
            <div className="absolute inset-0">
                <Image
                    src="/images/hero-restaurant.avif"
                    alt="Scorch restaurant hero"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-r from-ink-950/90 via-ink-950/70 to-ink-950/20" />
                <div className="absolute inset-0 bg-linear-to-t from-ink-950/60 via-transparent to-ink-950/20" />
            </div>

            <div className="relative container-sc py-24 z-10">

                <div className="max-w-2xl">

                    <div className="flex items-center gap-2 mb-6">
                        <div className="flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2">
                            <Flame className="h-4 w-4 text-scorch-400" />
                            <span className="text-xs font-bold tracking-widest text-white/90 uppercase">
                                Fire-Grilled Burgers & Shakes
                            </span>
                        </div>
                    </div>

                    <h1 className="font-display text-7xl sm:text-8xl lg:text-9xl tracking-wide text-white leading-[0.85]">
                        TASTE THE
                        <br />
                        <span className="text-gradient-scorch">BURN.</span>
                    </h1>

                    <p className="text-lg sm:text-xl text-white/80 mt-6 max-w-lg leading-relaxed">
                        Flame-grilled burgers, hand-breaded chicken, and hand-spun shakes.
                        No shortcuts, no compromises — just food worth craving.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-8">
                        <Link href="/menu" className="btn-primary btn-lg group">
                            Order Now
                            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                        <Link
                            href="/locations"
                            className="btn btn-lg bg-white/10 backdrop-blur-md text-white border border-white/20 transition-colors duration-300 hover:bg-white/20"
                        >
                            <MapPin className="h-5 w-5" />
                            Find Us
                        </Link>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 mt-12">
                        <div className="flex items-center gap-2">
                            <div className="flex -space-x-1">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Star key={i} className="h-4 w-4 text-ember-400 fill-ember-400" />
                                ))}
                            </div>
                            <span className="text-sm text-white/80">
                                <span className="font-bold text-white">4.9</span> from 12,000+ reviews
                            </span>
                        </div>

                        <div className="h-5 w-px bg-white/20" />

                        <div className="flex items-center gap-2 text-sm text-white/80">
                            <Clock className="h-4 w-4 text-scorch-400" />
                            <span>Avg delivery <span className="font-bold text-white">28 min</span></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;