import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";
import TabBar from "@/components/TabBar";

export default function HomePage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto px-6 pt-12 pb-4">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Hallo 👋</h1>
            <p className="text-gray-500 mt-1">Bereit für die nächste Einkaufsplanung?</p>
          </div>

          <Link href="/session/supermarket">
            <div className="bg-primary-600 rounded-3xl p-6 mb-8 hover:bg-primary-700 transition-colors cursor-pointer">
              <div className="text-3xl mb-3">🛒</div>
              <h2 className="text-white font-bold text-xl mb-1">Neue Planung starten</h2>
              <p className="text-primary-100 text-sm leading-relaxed">
                KI-gestützter Mahlzeiten- und Einkaufsplan auf Basis aktueller Angebote
              </p>
            </div>
          </Link>

          <div>
            <h2 className="font-bold text-gray-900 text-base mb-4">So funktioniert&apos;s</h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center text-lg shrink-0">
                  📍
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Schritt 1: Supermarkt wählen</div>
                  <div className="text-gray-500 text-sm">Wir laden die aktuellen Wochenangebote</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center text-lg shrink-0">
                  ⚙️
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Schritt 2: Plan konfigurieren</div>
                  <div className="text-gray-500 text-sm">Tage, Mahlzeiten & Budget festlegen</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center text-lg shrink-0">
                  ✨
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Schritt 3: KI erstellt Plan</div>
                  <div className="text-gray-500 text-sm">Claude optimiert Mahlzeiten & Einkaufsliste</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <TabBar />
      </div>
    </MobileFrame>
  );
}
