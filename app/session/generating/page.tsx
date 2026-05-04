"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import MobileFrame from "@/components/MobileFrame";

const steps = [
  "Analysiere Wochenangebote...",
  "Plane Mahlzeiten nach deinem Ziel...",
  "Berechne Nährwerte...",
  "Erstelle Einkaufsliste...",
];

export default function GeneratingPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        return prev;
      });
      setProgress((prev) => {
        if (prev < 100) return Math.min(prev + 25, 100);
        return prev;
      });
    }, 600);

    const timeout = setTimeout(() => {
      router.push("/session/meal-plan");
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [router]);

  return (
    <MobileFrame>
      <div className="flex flex-col flex-1 items-center justify-center px-6 py-12">
        <div className="text-6xl mb-6">🤖</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3 text-center">
          KI erstellt deinen Plan
        </h1>
        <p className="text-gray-500 text-sm text-center mb-10 leading-relaxed">
          Claude analysiert Angebote und erstellt deinen persönlichen Ernährungsplan.
        </p>

        <div className="w-full mb-8">
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-2 bg-primary-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="w-full flex flex-col gap-4">
          {steps.map((step, i) => {
            const done = i < activeStep;
            const active = i === activeStep;
            return (
              <div key={i} className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    done
                      ? "bg-primary-500 text-white"
                      : active
                      ? "border-2 border-primary-500 bg-primary-50"
                      : "border-2 border-gray-200 bg-white"
                  }`}
                >
                  {done ? "✓" : active ? "◎" : "○"}
                </div>
                <span
                  className={`text-sm ${
                    done ? "text-gray-400 line-through" : active ? "text-gray-900 font-medium" : "text-gray-400"
                  }`}
                >
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </MobileFrame>
  );
}
