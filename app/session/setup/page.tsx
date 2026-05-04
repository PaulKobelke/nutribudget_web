"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MobileFrame from "@/components/MobileFrame";

export default function SetupPage() {
  const [days, setDays] = useState("7");
  const [meals, setMeals] = useState("3x");
  const router = useRouter();

  const dayOptions = ["3", "5", "7", "14"];
  const mealOptions = ["2x", "3x", "4x"];

  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 px-6 pt-12 pb-8">
        <Link href="/session/supermarket" className="text-gray-500 text-sm mb-8 inline-block">
          ← Zurück
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Planung konfigurieren</h1>
          <p className="text-gray-500 text-sm">Wie viele Tage soll ich planen?</p>
        </div>

        <div className="flex flex-col gap-6 flex-1">
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-3">Anzahl Tage</label>
            <div className="flex gap-2">
              {dayOptions.map((d) => (
                <button
                  key={d}
                  onClick={() => setDays(d)}
                  className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${
                    days === d
                      ? "bg-primary-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-3">Mahlzeiten pro Tag</label>
            <div className="flex gap-2">
              {mealOptions.map((m) => (
                <button
                  key={m}
                  onClick={() => setMeals(m)}
                  className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${
                    meals === m
                      ? "bg-primary-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1.5">
              Budget (optional)
            </label>
            <input
              type="number"
              placeholder="z.B. 50 (für €50 max.)"
              className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 text-base outline-none focus:border-primary-500 transition-colors"
            />
            <p className="text-xs text-gray-400 mt-1.5">Leer lassen = kein Budget-Limit</p>
          </div>
        </div>

        <div className="mt-auto pt-6">
          <button
            onClick={() => router.push("/session/generating")}
            className="w-full bg-primary-600 text-white rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-700 transition-colors"
          >
            Plan erstellen lassen ✨
          </button>
        </div>
      </div>
    </MobileFrame>
  );
}
