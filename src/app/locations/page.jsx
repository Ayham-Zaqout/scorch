import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { locations } from "@/data/locations";

const page = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container-sc">
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-px w-8 bg-scorch-500" />

            <MapPin className="h-4 w-4 text-scorch-500" />
            <span className="text-eyebrow">Find Us</span>

            <span className="h-px w-8 bg-scorch-500" />
          </div>

          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-wide text-ink-900 leading-[0.9]">
            FOUR FIRES, FOUR CITIES
          </h2>

          <p className="text-ink-500 mt-5 text-lg leading-relaxed max-w-2xl mx-auto">
            Each location brings the same flame-grilled obsession to its
            neighborhood.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {locations.map((loc, i) => (
            <Link
              key={loc.id}
              href="/locations"
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white border border-ink-200 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={loc.image}
                  alt={loc.city.split(",")[0]}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-ink-950/80 via-ink-950/20 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin className="h-10 w-10 text-white/50 transition-all duration-300 group-hover:scale-110 group-hover:text-white/70" />
                </div>

                <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 px-2.5 py-1">
                  <div
                    className={`h-2 w-2 rounded-full
                                            ${
                                              loc.is_open
                                                ? "bg-green-300"
                                                : "bg-white/50"
                                            }`}
                  />
                  <span className="text-[11px] font-bold text-white uppercase tracking-wide">
                    {loc.is_open ? "Open" : "Closed"}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3">
                  <span className="font-display text-3xl tracking-wide text-white/90 leading-none">
                    0{i + 1}
                  </span>
                </div>
              </div>
              <div className="flex flex-col flex-1 p-5">
                <h3 className="font-bold text-lg text-ink-900 transition-colors duration-200 group-hover:text-scorch-600">
                  {loc.name}
                </h3>

                <p className="text-sm text-ink-500 mt-1">{loc.address}</p>

                <p className="text-sm font-semibold text-ink-600 mt-0.5">
                  {loc.city.split(",")[0]}
                </p>

                <div className="mt-3 pt-3 border-t border-ink-100 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-ink-500">
                    <Clock className="h-3.5 w-3.5 text-ink-400" />
                    {loc.hours}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-ink-500">
                    <Phone className="h-3.5 w-3.5 text-ink-400" />
                    {loc.phone}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 mt-4 py-2.5 rounded-full bg-ink-100 group-hover:bg-scorch-50 text-ink-600 group-hover:text-scorch-600 text-sm font-semibold transition-colors duration-200">
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default page;
