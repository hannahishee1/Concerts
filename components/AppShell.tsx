"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  ListMusic,
  PlusCircle,
  Calendar,
  Map,
  LineChart,
  Menu,
} from "lucide-react";
import ThemeSelector from "@/components/ThemeSelector";
import LogoutButton from "@/components/LogoutButton";
import { ui } from "@/lib/ui-classes";

const PRIMARY_NAV = [
  { href: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/add", label: "Add", Icon: PlusCircle },
  { href: "/concerts", label: "My Concerts", Icon: ListMusic },
] as const;

const MORE_NAV = [
  { href: "/calendar", label: "Calendar", Icon: Calendar },
  { href: "/map", label: "Map", Icon: Map },
  { href: "/cost-analysis", label: "Cost Analysis", Icon: LineChart },
] as const;

const DESKTOP_NAV = [...PRIMARY_NAV, ...MORE_NAV];

function isActive(activePath: string, href: string) {
  return activePath === href || activePath.startsWith(`${href}/`);
}

export default function AppShell({
  children,
  email,
  activePath,
}: {
  children: React.ReactNode;
  email: string | null;
  activePath: string;
}) {
  const moreActive = MORE_NAV.some(({ href }) => isActive(activePath, href));

  return (
    <div className="drawer md:drawer-open min-h-screen bg-base-200">
      <input id="mobile-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex flex-col min-h-screen pb-20 md:pb-0">
        <header className="bg-base-100 border-b border-base-300/80 shadow-sm sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-4 py-4 space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h1 className={ui.pageTitle}>Concert Cost Tracker</h1>
                <p className={`${ui.caption} mt-1 max-w-xl`}>
                  Log your shows, track spending, and discover which concerts gave you the
                  best bang for your buck.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 shrink-0">
                <div className="text-sm text-base-content/80 min-w-0">
                  <span className="font-medium">Signed in as</span>
                  <p
                    className="truncate max-w-[12rem] md:max-w-xs text-base-content/70"
                    title={email ?? undefined}
                  >
                    {email ?? "Guest"}
                  </p>
                </div>
                <ThemeSelector />
                <LogoutButton />
              </div>
            </div>

            <nav className="hidden md:flex tabs tabs-lifted bg-base-200/80 w-full overflow-x-auto flex-nowrap">
              {DESKTOP_NAV.map(({ href, label, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={`tab tab-sm lg:tab-md gap-2 whitespace-nowrap transition-colors duration-200 ${
                    isActive(activePath, href) ? "tab-active" : ""
                  }`}
                >
                  <Icon className="size-4 shrink-0" aria-hidden />
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6 md:py-8">{children}</main>

        <nav
          className="btm-nav btm-nav-md md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-base-300 bg-base-100/95 backdrop-blur"
          aria-label="Main navigation"
        >
          {PRIMARY_NAV.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              className={isActive(activePath, href) ? "active text-primary" : ""}
            >
              <Icon className="size-5" aria-hidden />
              <span className="btm-nav-label text-xs">{label}</span>
            </Link>
          ))}
          <label
            htmlFor="mobile-drawer"
            className={`cursor-pointer ${moreActive ? "active text-primary" : ""}`}
          >
            <Menu className="size-5" aria-hidden />
            <span className="btm-nav-label text-xs">More</span>
          </label>
        </nav>
      </div>

      <div className="drawer-side z-50 md:hidden">
        <label htmlFor="mobile-drawer" className="drawer-overlay" aria-label="Close menu" />
        <ul className="menu p-4 w-72 min-h-full bg-base-100 text-base-content">
          <li className="menu-title">More</li>
          {MORE_NAV.map(({ href, label, Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className={isActive(activePath, href) ? "active" : ""}
                onClick={() => {
                  const el = document.getElementById("mobile-drawer") as HTMLInputElement;
                  if (el) el.checked = false;
                }}
              >
                <Icon className="size-5" aria-hidden />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
