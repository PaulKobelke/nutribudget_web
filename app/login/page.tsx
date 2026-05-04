import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";

export default function LoginPage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 px-6 pt-12 pb-8">
        <Link href="/welcome" className="text-gray-500 text-sm mb-8 inline-block">
          ← Zurück
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Willkommen zurück</h1>
          <p className="text-gray-500">Melde dich mit deinem Konto an</p>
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
              placeholder="Dein Passwort"
              className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 text-base outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </div>

        <div className="mt-auto pt-6 flex flex-col gap-4">
          <Link
            href="/home"
            className="w-full bg-primary-600 text-white rounded-2xl py-4 text-center font-semibold text-base hover:bg-primary-700 transition-colors"
          >
            Anmelden
          </Link>
          <p className="text-center text-sm text-gray-500">
            Noch kein Konto?{" "}
            <Link href="/register" className="text-primary-600 font-medium">
              Registrieren
            </Link>
          </p>
        </div>
      </div>
    </MobileFrame>
  );
}
