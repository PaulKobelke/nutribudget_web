import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";

export default function RegisterPage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 px-6 pt-12 pb-8">
        <Link href="/welcome" className="text-gray-500 text-sm mb-8 inline-block">
          ← Zurück
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Konto erstellen</h1>
          <p className="text-gray-500">Starte deine smarte Einkaufsplanung</p>
        </div>

        <div className="flex flex-col gap-4 flex-1">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">E-Mail</label>
            <input
              type="email"
              placeholder="deine@email.de"
              className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 text-base outline-none focus:border-primary-500 transition-colors"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Passwort</label>
            <input
              type="password"
              placeholder="Min. 6 Zeichen"
              className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 text-base outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </div>

        <div className="mt-auto pt-6 flex flex-col gap-4">
          <Link
            href="/onboarding/goal"
            className="w-full bg-primary-600 text-white rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-700 transition-colors"
          >
            Registrieren
          </Link>
          <p className="text-center text-sm text-gray-500">
            Bereits registriert?{" "}
            <Link href="/login" className="text-primary-600 font-medium">
              Anmelden
            </Link>
          </p>
        </div>
      </div>
    </MobileFrame>
  );
}
