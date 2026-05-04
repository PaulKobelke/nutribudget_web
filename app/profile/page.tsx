import Link from "next/link";
import MobileFrame from "@/components/MobileFrame";
import TabBar from "@/components/TabBar";

export default function ProfilePage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto px-6 pt-12 pb-4">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Profil</h1>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-gray-50 rounded-2xl p-4">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Konto</div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-lg">
                  👤
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">demo@nutribudget.de</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Mein Profil</div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Ziel</span>
                  <span className="font-medium text-gray-900">Abnehmen</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Haushalt</span>
                  <span className="font-medium text-gray-900">2 Personen</span>
                </div>
              </div>
            </div>

            <Link
              href="/onboarding/goal"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
            >
              <span className="font-medium text-gray-900">Profil bearbeiten</span>
              <span className="text-gray-400">→</span>
            </Link>

            <button className="flex items-center justify-between p-4 bg-red-50 rounded-2xl hover:bg-red-100 transition-colors w-full text-left">
              <span className="font-medium text-red-600">Abmelden</span>
            </button>
          </div>
        </div>

        <TabBar />
      </div>
    </MobileFrame>
  );
}
