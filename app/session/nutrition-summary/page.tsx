import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";

const days = [
  {
    day: "Montag",
    kcal: 1847,
    macros: [
      { name: "Protein", current: 142, target: 150, color: "bg-blue-500" },
      { name: "Kohlenhydrate", current: 210, target: 200, color: "bg-yellow-400" },
      { name: "Fett", current: 68, target: 80, color: "bg-orange-400" },
    ],
  },
  {
    day: "Dienstag",
    kcal: 1920,
    macros: [
      { name: "Protein", current: 138, target: 150, color: "bg-blue-500" },
      { name: "Kohlenhydrate", current: 198, target: 200, color: "bg-yellow-400" },
      { name: "Fett", current: 75, target: 80, color: "bg-orange-400" },
    ],
  },
  {
    day: "Mittwoch",
    kcal: 1790,
    macros: [
      { name: "Protein", current: 135, target: 150, color: "bg-blue-500" },
      { name: "Kohlenhydrate", current: 195, target: 200, color: "bg-yellow-400" },
      { name: "Fett", current: 70, target: 80, color: "bg-orange-400" },
    ],
  },
  {
    day: "Donnerstag",
    kcal: 1850,
    macros: [
      { name: "Protein", current: 148, target: 150, color: "bg-blue-500" },
      { name: "Kohlenhydrate", current: 202, target: 200, color: "bg-yellow-400" },
      { name: "Fett", current: 72, target: 80, color: "bg-orange-400" },
    ],
  },
];

export default function NutritionSummaryPage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="px-6 pt-12 pb-4 border-b border-gray-100">
          <Link href="/session/shopping-list" className="text-gray-500 text-sm inline-block mb-3">
            ← Einkaufsliste
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Nährwert-Übersicht</h1>
          <p className="text-gray-500 text-sm mt-1">Deine Makros im Überblick</p>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="flex flex-col gap-4">
            {days.map((day) => (
              <div key={day.day} className="bg-gray-50 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-bold text-gray-900">{day.day}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-primary-600 font-semibold text-sm">{day.kcal} kcal</span>
                    <span className="text-xs text-primary-600 font-medium bg-primary-50 px-2 py-0.5 rounded-full">
                      ✓ Ziel
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  {day.macros.map((macro) => {
                    const pct = Math.min((macro.current / macro.target) * 100, 100);
                    return (
                      <div key={macro.name}>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-gray-600 font-medium">{macro.name}</span>
                          <span className="text-gray-500">
                            {macro.current}g / {macro.target}g
                          </span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-2 ${macro.color} rounded-full transition-all`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 bg-white">
          <Link
            href="/home"
            className="block w-full bg-primary-600 text-white rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-700 transition-colors"
          >
            Planung abschließen ✓
          </Link>
        </div>
      </div>
    </MobileFrame>
  );
}
