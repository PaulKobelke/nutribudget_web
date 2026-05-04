"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MobileFrame from "@/components/MobileFrame";

const sizes = [
  { id: "1", emoji: "🙋", label: "1 Person" },
  { id: "2", emoji: "👫", label: "2 Personen" },
  { id: "3", emoji: "👨‍👩‍👦", label: "3 Personen" },
  { id: "4", emoji: "👨‍👩‍👧‍👦", label: "4 Personen" },
  { id: "5", emoji: "👨‍👩‍👧‍👦👶", label: "5+ Personen" },
];

export default function OnboardingHouseholdPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const router = useRouter();

  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 px-6 pt-10 pb-8">
        <div className="h-1 bg-gray-100 rounded-full mb-8">
          <div className="h-1 bg-primary-500 rounded-full w-3/4 transition-all" />
        </div>

        <Link href="/onboarding/profile" className="text-gray-500 text-sm mb-6 inline-block">
          ← Zurück
        </Link>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Haushaltsgröße</h1>
          <p className="text-gray-500">Wir passen die Mengen automatisch an.</p>
        </div>

        <div className="flex flex-col gap-3 flex-1">
          {sizes.map((size) => (
            <button
              key={size.id}
              onClick={() => setSelected(size.id)}
              className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${
                selected === size.id
                  ? "border-primary-500 bg-primary-50"
                  : "border-gray-100 bg-gray-50"
              }`}
            >
              <span className="text-2xl">{size.emoji}</span>
              <span className="flex-1 font-semibold text-gray-900">{size.label}</span>
              {selected === size.id && (
                <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold">
                  ✓
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <button
            onClick={() => selected && router.push("/onboarding/dietary")}
            className={`w-full rounded-2xl py-4 text-center font-semibold text-base transition-colors ${
              selected
                ? "bg-primary-600 text-white hover:bg-primary-700"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Weiter
          </button>
        </div>
      </div>
    </MobileFrame>
  );
}
