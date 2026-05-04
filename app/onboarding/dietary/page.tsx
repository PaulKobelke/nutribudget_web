"use client";

import { useState } from "react";
import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";

const tags = [
  { id: "veg", emoji: "🥗", label: "Vegetarisch" },
  { id: "vegan", emoji: "🌱", label: "Vegan" },
  { id: "gluten", emoji: "🌾", label: "Glutenfrei" },
  { id: "lactose", emoji: "🥛", label: "Laktosefrei" },
  { id: "halal", emoji: "☪️", label: "Halal" },
  { id: "lowcarb", emoji: "🥩", label: "Low Carb" },
];

export default function OnboardingDietaryPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 px-6 pt-10 pb-8">
        <div className="h-1 bg-gray-100 rounded-full mb-8">
          <div className="h-1 bg-primary-500 rounded-full w-full transition-all" />
        </div>

        <Link href="/onboarding/household" className="text-gray-500 text-sm mb-6 inline-block">
          ← Zurück
        </Link>

        <div className="mb-2">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Ernährung</h1>
          <p className="text-gray-500">Wähle alles Zutreffende. Kann später geändert werden.</p>
        </div>
        <p className="text-sm text-gray-400 mb-6">Optional – du kannst auch überspringen.</p>

        <div className="flex flex-wrap gap-3 flex-1">
          {tags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => toggle(tag.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full border-2 font-medium text-sm transition-all ${
                selected.has(tag.id)
                  ? "border-primary-500 bg-primary-50 text-primary-700"
                  : "border-gray-200 bg-gray-50 text-gray-700"
              }`}
            >
              <span>{tag.emoji}</span>
              <span>{tag.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <Link
            href="/home"
            className="block w-full bg-primary-600 text-white rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-700 transition-colors"
          >
            Los geht&apos;s 🚀
          </Link>
        </div>
      </div>
    </MobileFrame>
  );
}
