import { Flame, Leaf, Snowflake, Sparkles } from "lucide-react";

export const tagConfig = {
  spicy: { label: "Spicy", icon: Flame, filter: true },
  new: { label: "New", filter: true },
  signature: { label: "Signature", icon: Sparkles, filter: true },
  vegan: { label: "Vegan", icon: Leaf, filter: true },

  vegetarian: { label: "Vegetarian", icon: Leaf },
  crispy: { label: "Crispy" },
  fresh: { label: "Fresh" },
  creamy: { label: "Creamy" },
  warm: { label: "Warm" },

  chocolate: { label: "Chocolate" },
  strawberry: { label: "Strawberry" },
  peanutbutter: { label: "Peanut Butter" },
  matcha: { label: "Matcha" },
  banana: { label: "Banana" },
  peach: { label: "Peach" },
  citrus: { label: "Citrus" },

  iced: { label: "Iced", icon: Snowflake },
  "bite-sized": { label: "Bite-Sized" },
  "peanut-butter": { label: "Peanut Butter" },
  green: { label: "Green" },
};

export const tagStyle = {
  spicy: "bg-scorch-500 text-white",
  new: "bg-ember-400 text-ink-900",
  signature: "bg-ink-900 text-white",
  vegan: "bg-green-600 text-white",
  vegetarian: "bg-green-500 text-white",

  default: "bg-white/90 text-ink-700",
};

export const filterTags = [
  { label: "All", value: "all" },
  ...Object.entries(tagConfig)
    .filter(([, config]) => config.filter)
    .map(([value, config]) => ({ value, ...config })),
];
