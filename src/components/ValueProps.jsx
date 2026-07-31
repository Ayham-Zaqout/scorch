import { Flame, Clock, Snowflake, } from "lucide-react";


const ValueProps = () => {

    const valueProps = [
        { icon: Flame, title: 'Fire-Grilled', desc: 'Charred over open flame — not a flat-top in sight.' },
        { icon: Clock, title: '28-Min Delivery', desc: 'Average delivery under 30 minutes, or your dessert is free.' },
        { icon: Snowflake, title: 'Never Frozen', desc: 'Fresh beef delivered daily. It has never seen a freezer.' },
    ];

    return (
        <section className="border-y border-ink-200 bg-white">
            <div className="container-sc py-14">
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-ink-200">
                    {valueProps.map((item) => (
                        <div
                            key={item.title}
                            className="flex items-start gap-5 sm:px-10 first:sm:pl-0 last:sm:pr-0 py-7 first:pt-0 last:pb-0 sm:py-0 group"
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-scorch-50 text-scorch-500 group-hover:bg-scorch-500 group-hover:text-white transition-colors duration-300">
                                <item.icon className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-ink-900 text-base">{item.title}</h3>
                                <p className="text-sm text-ink-500 mt-1.5 leading-relaxed max-w-xs">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ValueProps