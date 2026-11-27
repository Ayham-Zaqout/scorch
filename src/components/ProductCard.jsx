import Image from "next/image";
import Link from "next/link";
import { Flame, Plus } from "lucide-react";

import { tagConfig, tagStyle } from "@/data/tags";
import { formatPrice } from "@/lib/format";

export default function ProductCard({ item, priority = false }) {
  return (
    <Link
      href={`/menu/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-scorch-300 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scorch-500"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-ink-100">
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            priority={priority}
            unoptimized={item.image_url.startsWith("http")}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Flame className="h-10 w-10 text-ink-300" />
          </div>
        )}

        {item.tags.length > 0 && (
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {item.tags.slice(0, 2).map((tag) => {
              const config = tagConfig[tag];
              const Icon = config?.icon;
              return (
                <span key={tag} className={`chip text-xs shadow-soft ${tagStyle[tag] || tagStyle.default}`}>
                  {Icon && <Icon className="h-3 w-3" />}
                  {config?.label || tag}
                </span>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-bold text-ink-900 transition-colors group-hover:text-scorch-600 sm:text-lg">
            {item.name}
          </h3>
          <span className="shrink-0 text-base font-bold text-scorch-600 sm:text-lg">{formatPrice(item.price)}</span>
        </div>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-500">{item.description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-3">
          <span className="text-xs text-ink-500">{item.calories ? `${item.calories} cal` : ""}</span>
          <span className="flex items-center gap-1 text-sm font-semibold text-scorch-600">
            <Plus className="h-4 w-4" />
            Customize
          </span>
        </div>
      </div>
    </Link>
  );
}
