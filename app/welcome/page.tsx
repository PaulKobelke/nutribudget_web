import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";

export default function WelcomePage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 items-center justify-center px-6 py-12">
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div className="w-20 h-20 bg-primary-50 rounded-3xl flex items-center justify-center text-4xl mb-2">
            🥗
          </div>
          <h1 className="text-4xl font-bold text-primary-600 tracking-tight">
            NutriBudget
          </h1>
          <p className="text-gray-500 text-lg text-center">
            Smarter einkaufen. Besser essen.
          </p>
        </div>

        <div className="w-full flex flex-col gap-3 pb-8">
          <Link
            href="/register"
            className="w-full bg-primary-600 text-white rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-700 transition-colors"
          >
            Kostenlos starten
          </Link>
          <Link
            href="/login"
            className="w-full border-2 border-primary-600 text-primary-600 rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-50 transition-colors"
          >
            Anmelden
          </Link>
        </div>
      </div>
    </MobileFrame>
  );
}
