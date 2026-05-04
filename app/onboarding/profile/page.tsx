import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";

export default function OnboardingProfilePage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 px-6 pt-10 pb-8">
        <div className="h-1 bg-gray-100 rounded-full mb-8">
          <div className="h-1 bg-primary-500 rounded-full w-2/4 transition-all" />
        </div>

        <Link href="/onboarding/goal" className="text-gray-500 text-sm mb-6 inline-block">
          ← Zurück
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Dein Profil</h1>
          <p className="text-gray-500">Für die genaue Kalorienberechnung.</p>
        </div>

        <div className="flex flex-col gap-4 flex-1">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Alter</label>
            <input
              type="number"
              placeholder="z.B. 28"
              className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 text-base outline-none focus:border-primary-500 transition-colors"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Gewicht (kg)</label>
            <input
              type="number"
              placeholder="z.B. 75"
              className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 text-base outline-none focus:border-primary-500 transition-colors"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Größe (cm)</label>
            <input
              type="number"
              placeholder="z.B. 178"
              className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 text-base outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </div>

        <div className="mt-auto pt-6">
          <Link
            href="/onboarding/household"
            className="block w-full bg-primary-600 text-white rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-700 transition-colors"
          >
            Weiter
          </Link>
        </div>
      </div>
    </MobileFrame>
  );
}
