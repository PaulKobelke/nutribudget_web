"use client";

export default function MobileFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-8">
      <div
        className="relative bg-white w-full max-w-[390px] min-h-[844px] rounded-[48px] shadow-2xl overflow-hidden flex flex-col"
        style={{ boxShadow: "0 25px 80px rgba(0,0,0,0.25)" }}
      >
        {children}
      </div>
    </div>
  );
}
