"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TabBar() {
  const pathname = usePathname();

  const tabs = [
    { href: "/home", label: "Startseite", icon: "🏠" },
    { href: "/history", label: "Verlauf", icon: "🕐" },
    { href: "/profile", label: "Profil", icon: "👤" },
  ];

  return (
    <div className="border-t border-gray-100 bg-white flex">
      {tabs.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex-1 flex flex-col items-center py-3 gap-1 text-xs font-medium transition-colors ${
              active ? "text-primary-600" : "text-gray-400"
            }`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
