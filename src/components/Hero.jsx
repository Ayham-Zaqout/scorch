import { Flame, ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative min-h-[34rem] lg:min-h-[40rem] flex items-center overflow-hidden">
            <div className="absolute inset-0">
                <Image
                    src="/images/hero-restaurant.avif"
                    alt=""
                    sizes="100vw"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-r from-ink-950/90 via-ink-950/70 to-ink-950/20" />
                <div className="absolute inset-0 bg-linear-to-t from-ink-950/60 via-transparent to-ink-950/20" />
            </div>

            <div className="relative container-sc pt-28 pb-16 z-10">

                <div className="max-w-2xl">

                    <div className="flex items-center gap-2 mb-6">
                        <div className="flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2">
                            <Flame className="h-4 w-4 text-scorch-400" />
                            <span className="text-xs font-bold tracking-widest text-white/90 uppercase">
                                Fire-Grilled Burgers & Shakes
                            </span>
                        </div>
                    </div>

                    <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl tracking-wide text-white leading-[0.85]">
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
                </div>
            </div>
        </section>
    );
};

export default Hero;