"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DocIcon, GearIcon, GridIcon, LogoMarkIcon, UsersIcon } from "@/components/Icons";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: GridIcon },
  { href: "/leads", label: "Leads", icon: UsersIcon },
  { href: "/reports", label: "Reports", icon: DocIcon },
] as const;

const DEFAULT_ACCENT = "#4338ca";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [accent, setAccent] = useState(DEFAULT_ACCENT);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty("--accent-soft", `${accent}1a`);
  }, [accent]);

  return (
    <div className="app">
      <div className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <LogoMarkIcon />
          </div>
          <div className="brand-name">[Client logo]</div>
        </div>

        <nav className="nav">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`nav-item${pathname === href ? " active" : ""}`}
            >
              <Icon />
              {label}
            </Link>
          ))}
          <div className="nav-item">
            <GearIcon />
            Settings
          </div>
        </nav>

        <div className="sidebar-foot">
          Connected: EngageBay · Hootsuite · Vidyard
          <div className="accent-picker">
            Brand color
            <input
              type="color"
              value={accent}
              onChange={(e) => setAccent(e.target.value)}
              aria-label="Brand accent color"
            />
          </div>
        </div>
      </div>

      <main className="main">{children}</main>
    </div>
  );
}
