import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";

const categories = [
  {
    name: "FLEISCH & FISCH",
    items: [
      { icon: "✓", name: "Hähnchenbrust (500g)", price: "~€3.29–4.99", badge: null },
      { icon: "🏷️", name: "Lachsfilet (250g)", price: "€2.99", badge: "Wochenangebot" },
    ],
  },
  {
    name: "GETREIDE",
    items: [
      { icon: "✓", name: "Haferflocken (500g)", price: "~€0.79–1.49", badge: null },
      { icon: "✓", name: "Pasta (500g)", price: "~€0.80–1.50", badge: null },
    ],
  },
  {
    name: "GEMÜSE",
    items: [
      { icon: "⚠️", name: "Brokkoli (400g)", price: "~€0.99–1.49", badge: "Verfügbarkeit nicht garantiert" },
    ],
  },
  {
    name: "MILCHPRODUKTE",
    items: [
      { icon: "✓", name: "Griechischer Joghurt (500g)", price: "~€1.29–1.99", badge: null },
    ],
  },
  {
    name: "HÜLSENFRÜCHTE",
    items: [
      { icon: "✓", name: "Linsen (500g)", price: "~€1.19–1.79", badge: null },
    ],
  },
];

export default function ShoppingListPage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="px-6 pt-12 pb-4 border-b border-gray-100">
          <Link href="/session/meal-plan" className="text-gray-500 text-sm inline-block mb-3">
            ← Mahlzeiten-Plan
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Einkaufsliste</h1>
          <p className="text-gray-500 text-sm mt-1">Geschätzte Kosten: ~€8.86 – €12.46</p>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="flex flex-col gap-5">
            {categories.map((cat) => (
              <div key={cat.name}>
                <div className="text-xs font-bold text-gray-400 tracking-widest mb-2">{cat.name}</div>
                <div className="flex flex-col gap-2">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 bg-gray-50 rounded-xl p-3"
                    >
                      <span className="text-base w-6 text-center">{item.icon}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                        {item.badge && (
                          <div className={`text-xs mt-0.5 ${
                            item.icon === "🏷️" ? "text-primary-600 font-medium" : "text-orange-500"
                          }`}>
                            {item.badge}
                          </div>
                        )}
                      </div>
                      <div className="text-sm text-gray-500 font-medium">{item.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 bg-white">
          <Link
            href="/session/nutrition-summary"
            className="block w-full bg-primary-600 text-white rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-700 transition-colors"
          >
            Nährwert-Übersicht →
          </Link>
        </div>
      </div>
    </MobileFrame>
  );
}
