import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell, Pill, SectionCard, StatCard } from "@/components/app-shell";
import {
  COLLECTION_TREND,
  KPIS,
  REVENUE_LEAKAGE_BREAKDOWN,
  WARD_PERFORMANCE,
  formatCr,
  formatINR,
} from "@/lib/mock-data";
import { AlertTriangle, TrendingUp, Building2, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Revenue Dashboard — GMC Property Tax Intelligence" },
      {
        name: "description",
        content:
          "Executive revenue intelligence for Guwahati Municipal Corporation: leakage, collection efficiency, and recoverable potential.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <AppShell
      title="Revenue Intelligence Dashboard"
      subtitle="Guwahati Municipal Corporation · FY 2026 · Updated 10 min ago"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Estimated Leakage"
          value={formatCr(KPIS.estimatedLeakageCr)}
          tone="danger"
          hint="Across unregistered + under-assessed properties"
        />
        <StatCard
          label="Recoverable Potential"
          value={formatCr(KPIS.recoverablePotentialCr)}
          tone="emerald"
          delta="+12.4% vs last quarter"
        />
        <StatCard
          label="YTD Collection"
          value={formatCr(KPIS.ytdCollectionCr)}
          tone="gold"
          hint={`Target ${formatCr(KPIS.ytdTargetCr)} · ${Math.round(
            (KPIS.ytdCollectionCr / KPIS.ytdTargetCr) * 100,
          )}% achieved`}
        />
        <StatCard
          label="Collection Efficiency"
          value={`${KPIS.collectionEfficiency}%`}
          delta="+3.1 pts MoM"
          tone="emerald"
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <StatCard label="Total Properties Mapped" value={formatINR(KPIS.mappedProperties)} hint={`of ${formatINR(KPIS.totalProperties)} estimated`} />
        <StatCard label="Unregistered Discovered" value={formatINR(KPIS.unregisteredDiscovered)} tone="gold" />
        <StatCard label="Under-assessed Flagged" value={formatINR(KPIS.underAssessedFlagged)} tone="gold" />
        <StatCard label="Duplicate Clusters" value={formatINR(KPIS.duplicateClusters)} tone="danger" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        <SectionCard
          title="Collection vs Target"
          description="Monthly collected revenue and recoveries from flagged cases (₹ Cr)"
          className="lg:col-span-2"
        >
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={COLLECTION_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="target" stroke="var(--gold)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                <Line type="monotone" dataKey="collected" stroke="var(--navy)" strokeWidth={2.5} />
                <Line type="monotone" dataKey="recovered" stroke="var(--emerald)" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard
          title="Leakage Breakdown"
          description="Estimated annual leakage by cause (₹ Cr)"
        >
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={REVENUE_LEAKAGE_BREAKDOWN}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={45}
                  outerRadius={85}
                  paddingAngle={2}
                >
                  {REVENUE_LEAKAGE_BREAKDOWN.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="text-xs space-y-1.5 mt-2">
            {REVENUE_LEAKAGE_BREAKDOWN.map((d) => (
              <li key={d.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-2.5 rounded-sm" style={{ background: d.color }} />
                  {d.name}
                </span>
                <span className="font-medium tabular-nums">₹{d.value} Cr</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        <SectionCard
          title="Ward Performance"
          description="Collected vs leakage by ward (₹ Cr)"
          className="lg:col-span-2"
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WARD_PERFORMANCE}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="ward" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="collected" fill="var(--navy)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="leakage" fill="var(--gold)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard
          title="AI Findings — last 24 hrs"
          description="High-priority items for review"
        >
          <ul className="space-y-3">
            <FindingRow
              icon={<AlertTriangle className="size-4 text-destructive" />}
              title="184 new duplicate clusters detected"
              meta="Revenue impact ≈ ₹1.42 Cr · Confidence > 80%"
            />
            <FindingRow
              icon={<Building2 className="size-4 text-gold" />}
              title="1,204 unregistered structures from satellite delta"
              meta="Ward 22 · Ward 28 · Ward 31"
            />
            <FindingRow
              icon={<Sparkles className="size-4 text-emerald" />}
              title="612 use-type mismatches (Residential → Commercial)"
              meta="Reassessment uplift ≈ ₹78 L"
            />
            <FindingRow
              icon={<TrendingUp className="size-4 text-emerald" />}
              title="UPI collection share crossed 48%"
              meta="+6.2 pts in 30 days"
            />
          </ul>
        </SectionCard>
      </div>

      <div className="mt-6">
        <SectionCard title="Ward Leaderboard" description="Top performing wards by collection efficiency">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted-foreground border-b">
                  <th className="py-2 pr-4">Ward</th>
                  <th className="py-2 pr-4">Area</th>
                  <th className="py-2 pr-4 text-right">Collected (₹ Cr)</th>
                  <th className="py-2 pr-4 text-right">Leakage (₹ Cr)</th>
                  <th className="py-2 pr-4 text-right">Unregistered</th>
                  <th className="py-2 pr-4 text-right">Efficiency</th>
                </tr>
              </thead>
              <tbody>
                {[...WARD_PERFORMANCE]
                  .sort((a, b) => b.efficiency - a.efficiency)
                  .map((w) => (
                    <tr key={w.ward} className="border-b last:border-0 hover:bg-accent/40">
                      <td className="py-2.5 pr-4 font-medium">{w.ward}</td>
                      <td className="py-2.5 pr-4 text-muted-foreground">{w.name}</td>
                      <td className="py-2.5 pr-4 text-right tabular-nums">{w.collected.toFixed(1)}</td>
                      <td className="py-2.5 pr-4 text-right tabular-nums">{w.leakage.toFixed(1)}</td>
                      <td className="py-2.5 pr-4 text-right tabular-nums">{formatINR(w.unregistered)}</td>
                      <td className="py-2.5 pr-4 text-right">
                        <Pill tone={w.efficiency >= 70 ? "emerald" : w.efficiency >= 55 ? "gold" : "danger"}>
                          {w.efficiency}%
                        </Pill>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

function FindingRow({ icon, title, meta }: { icon: React.ReactNode; title: string; meta: string }) {
  return (
    <li className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0">
      <div className="mt-0.5">{icon}</div>
      <div className="min-w-0">
        <div className="text-sm font-medium text-foreground">{title}</div>
        <div className="text-xs text-muted-foreground mt-0.5">{meta}</div>
      </div>
    </li>
  );
}
