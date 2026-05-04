import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";

const mealPlan = [
  {
    day: "Montag",
    meals: [
      { type: "FRÜHSTÜCK", name: "Haferflocken mit Beeren", kcal: 380 },
      { type: "MITTAGESSEN", name: "Hähnchenbrust mit Reis", kcal: 520 },
      { type: "ABENDESSEN", name: "Lachsfilet mit Brokkoli", kcal: 480 },
    ],
  },
  {
    day: "Dienstag",
    meals: [
      { type: "FRÜHSTÜCK", name: "Griechischer Joghurt mit Granola", kcal: 340 },
      { type: "MITTAGESSEN", name: "Linsensuppe mit Brot", kcal: 450 },
      { type: "ABENDESSEN", name: "Pasta mit Tomatensoße", kcal: 560 },
    ],
  },
  {
    day: "Mittwoch",
    meals: [
      { type: "FRÜHSTÜCK", name: "Rührei mit Vollkornbrot", kcal: 360 },
      { type: "MITTAGESSEN", name: "Quinoa-Salat mit Avocado", kcal: 480 },
      { type: "ABENDESSEN", name: "Putenbrust mit Süßkartoffeln", kcal: 510 },
    ],
  },
  {
    day: "Donnerstag",
    meals: [
      { type: "FRÜHSTÜCK", name: "Smoothie Bowl mit Früchten", kcal: 320 },
      { type: "MITTAGESSEN", name: "Gemüse-Curry mit Reis", kcal: 440 },
      { type: "ABENDESSEN", name: "Gegrillter Lachs mit Salat", kcal: 490 },
    ],
  },
  {
    day: "Freitag",
    meals: [
      { type: "FRÜHSTÜCK", name: "Haferflocken mit Apfel", kcal: 350 },
      { type: "MITTAGESSEN", name: "Hähnchenwrap", kcal: 500 },
      { type: "ABENDESSEN", name: "Zucchini-Nudeln mit Bolognese", kcal: 520 },
    ],
  },
  {
    day: "Samstag",
    meals: [
      { type: "FRÜHSTÜCK", name: "Pancakes mit Beeren", kcal: 400 },
      { type: "MITTAGESSEN", name: "Linsen-Dal mit Naan", kcal: 460 },
      { type: "ABENDESSEN", name: "Ofengemüse mit Hummus", kcal: 380 },
    ],
  },
  {
    day: "Sonntag",
    meals: [
      { type: "FRÜHSTÜCK", name: "Granola mit Joghurt", kcal: 340 },
      { type: "MITTAGESSEN", name: "Sonntagsbraten mit Gemüse", kcal: 580 },
      { type: "ABENDESSEN", name: "Tomatensuppe mit Brot", kcal: 360 },
    ],
  },
];

export default function MealPlanPage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="px-6 pt-12 pb-4 border-b border-gray-100">
          <h1 className="text-xl font-bold text-gray-900">Dein Mahlzeiten-Plan</h1>
          <p className="text-gray-500 text-sm mt-1">7 Tage · 3 Mahlzeiten/Tag</p>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="flex flex-col gap-4">
            {mealPlan.map((day) => (
              <div key={day.day} className="bg-gray-50 rounded-2xl p-4">
                <div className="font-bold text-gray-900 mb-3">{day.day}</div>
                <div className="flex flex-col gap-2.5">
                  {day.meals.map((meal) => (
                    <div key={meal.type} className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-gray-400 tracking-wide">
                          {meal.type}
                        </div>
                        <div className="text-sm text-gray-800 font-medium">{meal.name}</div>
                      </div>
                      <div className="text-sm text-primary-600 font-semibold">{meal.kcal} kcal</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 bg-white">
          <Link
            href="/session/shopping-list"
            className="block w-full bg-primary-600 text-white rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-700 transition-colors"
          >
            Zur Einkaufsliste →
          </Link>
        </div>
      </div>
    </MobileFrame>
  );
}
