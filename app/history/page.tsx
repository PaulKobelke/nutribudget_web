import MobileFrame from "@/components/MobileFrame";
import TabBar from "@/components/TabBar";

export default function HistoryPage() {
  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto px-6 pt-12 pb-4">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Verlauf</h1>
            <p className="text-gray-500 mt-1">Deine bisherigen Planungen</p>
          </div>

          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="text-5xl">🕐</div>
            <p className="text-gray-500 text-center text-sm leading-relaxed">
              Noch keine Planungen. Starte deine erste Einkaufsplanung!
            </p>
          </div>
        </div>

        <TabBar />
      </div>
    </MobileFrame>
  );
}
