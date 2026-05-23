import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Map,
  Building2,
  Copy,
  Calculator,
  ClipboardCheck,
  CreditCard,
  BarChart3,
  Building,
  Bell,
  Search,
} from "lucide-react";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/properties", label: "Property Records", icon: Building2 },
  { to: "/gis-map", label: "GIS Map", icon: Map },
  { to: "/duplicates", label: "Duplicate Detection", icon: Copy },
  { to: "/assessment", label: "Tax Estimation", icon: Calculator },
  { to: "/verification", label: "Field Verification", icon: ClipboardCheck },
  { to: "/payments", label: "Payments", icon: CreditCard },
  { to: "/reports", label: "Reports & MIS", icon: BarChart3 },
] as const;

export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
        <div className="px-5 py-5 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-md bg-gold flex items-center justify-center text-gold-foreground">
              <Building className="size-5" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-sm">GMC Revenue</div>
              <div className="text-[11px] text-sidebar-foreground/70">
                Property Tax Intelligence
              </div>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV.map((item) => {
            const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-gold"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                }`}
              >
                <Icon className="size-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="px-4 py-3 border-t border-sidebar-border text-[11px] text-sidebar-foreground/60">
          v1.0 · Pilot · 3 Wards Live
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b bg-card flex items-center justify-between px-6 gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-semibold text-foreground truncate">{title}</h1>
            {subtitle && (
              <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md border bg-background text-sm text-muted-foreground w-72">
              <Search className="size-4" />
              <input
                placeholder="Search PID, owner, address..."
                className="bg-transparent outline-none flex-1 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <button className="relative p-2 rounded-md hover:bg-accent">
              <Bell className="size-4" />
              <span className="absolute top-1 right-1 size-1.5 rounded-full bg-destructive" />
            </button>
            <div className="size-9 rounded-full bg-navy text-navy-foreground flex items-center justify-center text-sm font-medium">
              BP
            </div>
          </div>
        </header>

        {actions && (
          <div className="px-6 py-3 border-b bg-card/50 flex flex-wrap items-center gap-2">
            {actions}
          </div>
        )}

        <main className="flex-1 p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta,
  tone = "default",
  hint,
}: {
  label: string;
  value: string;
  delta?: string;
  tone?: "default" | "emerald" | "gold" | "danger";
  hint?: string;
}) {
  const toneClass =
    tone === "emerald"
      ? "border-l-emerald"
      : tone === "gold"
      ? "border-l-gold"
      : tone === "danger"
      ? "border-l-danger"
      : "border-l-navy";
  return (
    <div className={`bg-card border border-border rounded-lg p-4 border-l-4 ${toneClass}`}>
      <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
        {label}
      </div>
      <div className="mt-2 text-2xl font-semibold text-foreground tabular-nums">{value}</div>
      {delta && <div className="text-xs text-emerald mt-1">{delta}</div>}
      {hint && <div className="text-[11px] text-muted-foreground mt-1">{hint}</div>}
    </div>
  );
}

export function SectionCard({
  title,
  description,
  right,
  children,
  className = "",
}: {
  title: string;
  description?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      <div className="flex items-start justify-between gap-4 px-5 py-4 border-b">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          {description && (
            <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
          )}
        </div>
        {right}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

export function Pill({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "emerald" | "gold" | "danger" | "muted";
}) {
  const cls =
    tone === "emerald"
      ? "bg-emerald/10 text-emerald border-emerald/20"
      : tone === "gold"
      ? "bg-gold/15 text-foreground border-gold/30"
      : tone === "danger"
      ? "bg-destructive/10 text-destructive border-destructive/20"
      : tone === "muted"
      ? "bg-muted text-muted-foreground border-border"
      : "bg-navy/10 text-navy border-navy/20";
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${cls}`}>
      {children}
    </span>
  );
}
