import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";

export default function SupermarketPage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 px-6 pt-12 pb-8">
        <Link href="/home" className="text-gray-500 text-sm mb-8 inline-block">
          ← Zurück
        </Link>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Supermarkt wählen</h1>
          <p className="text-gray-500 text-sm">Wir laden die aktuellen Wochenangebote für deinen Markt.</p>
        </div>

        <div className="flex-1 bg-gray-100 rounded-3xl flex flex-col items-center justify-center gap-3 min-h-[280px]">
          <span className="text-4xl">📍</span>
          <p className="font-medium text-gray-600">Kartenansicht folgt in Phase 4</p>
          <p className="text-xs text-gray-400 text-center px-8">
            (Google Places API + react-native-maps)
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/session/setup"
            className="block w-full bg-primary-600 text-white rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-700 transition-colors"
          >
            Weiter (Demo)
          </Link>
        </div>
      </div>
    </MobileFrame>
  );
}
