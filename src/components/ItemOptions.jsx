"use client";

import { Check } from "lucide-react";

export default function ItemOptions({
    groupedOptions,
    toggleOption,
    isOptionSelected,
}) {
    if (Object.keys(groupedOptions).length === 0) {
        return null;
    }

    return (
        <div className="mt-8 space-y-6">
            {Object.entries(groupedOptions).map(([groupName, opts]) => (
                <div key={groupName}>
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider">
                            {groupName}
                        </h3>

                        <span className="text-xs text-ink-400">
                            {opts[0].group_type === "single"
                                ? "Choose one"
                                : "Choose any"}
                        </span>
                    </div>

                    <div className="space-y-2">
                        {opts.map((opt) => {
                            const isSelected = isOptionSelected(opt);
                            const isSingle = opt.group_type === "single";

                            return (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => toggleOption(opt)}
                                    className={`flex items-center justify-between w-full rounded-2xl border p-4 transition-colors duration-300 ${isSelected
                                        ? "border-scorch-400 bg-scorch-50"
                                        : "border-ink-200 bg-white hover:border-ink-300 hover:bg-ink-50"
                                        }`}>
                                    <div className="flex items-center gap-3">
                                        <div
                                            className={`flex h-6 w-6 items-center justify-center transition-colors duration-300 ${isSingle
                                                ? `rounded-full border-2 ${isSelected
                                                    ? "bg-scorch-500 border-scorch-500"
                                                    : "border-ink-300"
                                                }`
                                                : `rounded-md border-2 ${isSelected
                                                    ? "bg-scorch-500 border-scorch-500"
                                                    : "border-ink-300"
                                                }`
                                                }`}>
                                            {isSelected && (
                                                <Check className="h-3.5 w-3.5 text-white" />
                                            )}
                                        </div>

                                        <span
                                            className={`font-semibold ${isSelected
                                                ? "text-ink-900"
                                                : "text-ink-600"
                                                }`}
                                        >
                                            {opt.option_name}
                                        </span>
                                    </div>

                                    {Number(opt.price_modifier) > 0 && (
                                        <span className="text-sm font-semibold text-scorch-600">
                                            +$
                                            {Number(
                                                opt.price_modifier
                                            ).toFixed(2)}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}