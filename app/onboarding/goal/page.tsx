"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MobileFrame from "@/components/MobileFrame";

const goals = [
  { id: "lose", emoji: "🔥", title: "Abnehmen", desc: "Kaloriendefizit, sättigende Mahlzeiten" },
  { id: "gain", emoji: "💪", title: "Zunehmen", desc: "Kalorienüberschuss, proteinreich" },
  { id: "maintain", emoji: "⚖️", title: "Gewicht halten", desc: "Ausgewogene Ernährung" },
  { id: "energy", emoji: "⚡", title: "Mehr Energie", desc: "Optimales Makro-Timing" },
  { id: "sport", emoji: "🏃", title: "Sport & Leistung", desc: "Für aktive Nutzer" },
];

export default function OnboardingGoalPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const router = useRouter();

  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 px-6 pt-10 pb-8">
        <div className="h-1 bg-gray-100 rounded-full mb-8">
          <div className="h-1 bg-primary-500 rounded-full w-1/4 transition-all" />
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Was ist dein Ziel?</h1>
          <p className="text-gray-500">Wir optimieren deinen Ernährungsplan danach.</p>
        </div>

        <div className="flex flex-col gap-3 flex-1">
          {goals.map((goal) => (
            <button
              key={goal.id}
              onClick={() => setSelected(goal.id)}
              className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${
                selected === goal.id
                  ? "border-primary-500 bg-primary-50"
                  : "border-gray-100 bg-gray-50"
              }`}
            >
              <span className="text-2xl">{goal.emoji}</span>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">{goal.title}</div>
                <div className="text-sm text-gray-500">{goal.desc}</div>
              </div>
              {selected === goal.id && (
                <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold">
                  ✓
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <button
            onClick={() => selected && router.push("/onboarding/profile")}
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
