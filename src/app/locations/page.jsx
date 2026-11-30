"use client";

import { useCallback, useEffect, useState } from "react";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import Image from "next/image";

import { getLocations } from "@/api";
import { hoursLines } from "@/lib/format";
import { LocationSkeleton } from "@/components/Skeleton";
import StateMessage from "@/components/StateMessage";

const directionsUrl = (loc) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${loc.addressLine}, ${loc.city}`)}`;

export default function LocationsPage() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    try {
      setLocations(await getLocations());
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) load();
    });
    return () => {
      active = false;
    };
  }, [load]);

  return (
    <section className="bg-white pt-28 pb-16 sm:pb-20">
      <div className="container-sc">
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-px w-8 bg-scorch-500" />
            <MapPin className="h-4 w-4 text-scorch-500" aria-hidden="true" />
            <span className="text-eyebrow">Find Us</span>
          </div>
          <h1 className="font-display text-5xl leading-[0.9] tracking-wide text-ink-900 sm:text-6xl">
            OUR LOCATIONS
          </h1>
          <p className="mt-4 max-w-2xl text-ink-600">
            Pick the Scorch closest to you. You choose your location again when
            you check out.
          </p>
        </div>

        {loading ? (
          <LocationSkeleton />
        ) : failed ? (
          <StateMessage error title="Couldn't load locations" onRetry={load}>
            Please check your connection and try again.
          </StateMessage>
        ) : locations.length === 0 ? (
          <StateMessage title="No locations yet">
            Please check back soon.
          </StateMessage>
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((loc, i) => {
              const open = loc.isOpen !== false;
              return (
                <li
                  key={loc.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-card"
                >
                  <div className="relative h-40 bg-ink-100">
                    {loc.imageUrl ? (
                      <Image
                        src={loc.imageUrl}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        priority={i < 3}
                        unoptimized={loc.imageUrl.startsWith("http")}
                        className="object-cover"
                      />
                    ) : (
                      <MapPin
                        className="m-auto h-8 w-8 text-ink-300"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`absolute left-3 top-3 chip text-xs shadow-soft ${open ? "bg-green-700 text-white" : "bg-ink-800 text-white"}`}
                    >
                      {open ? "Open" : "Closed"}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-bold text-ink-900">
                      {loc.name}
                    </h2>
                    <p className="mt-1 text-sm text-ink-600">
                      {loc.addressLine}, {loc.city}
                    </p>

                    <div className="mt-3 space-y-1.5 border-t border-ink-100 pt-3 text-sm text-ink-600">
                      {hoursLines(loc.openingHours).map((line) => (
                        <p key={line} className="flex items-center gap-2">
                          <Clock
                            className="h-4 w-4 shrink-0 text-ink-500"
                            aria-hidden="true"
                          />
                          {line}
                        </p>
                      ))}
                      {loc.phone && (
                        <p className="flex items-center gap-2">
                          <Phone
                            className="h-4 w-4 shrink-0 text-ink-500"
                            aria-hidden="true"
                          />
                          <a
                            href={`tel:${loc.phone.replace(/[^\d+]/g, "")}`}
                            dir="ltr"
                            className="hover:text-scorch-700"
                          >
                            {loc.phone}
                          </a>
                        </p>
                      )}
                    </div>

                    <a
                      href={directionsUrl(loc)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary btn-sm mt-4 w-full"
                    >
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                      Get directions
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
