import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AppShell, Pill, SectionCard, StatCard } from "@/components/app-shell";
import { COLLECTION_TREND, WARD_PERFORMANCE, formatCr, formatINR } from "@/lib/mock-data";
import { Download, FileText } from "lucide-react";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports & MIS — GMC" },
      { name: "description", content: "Pre-built reports and revenue intelligence for GMC stakeholders." },
    ],
  }),
  component: ReportsPage,
});

const REPORTS = [
  { name: "Ward-wise demand & collection", period: "Monthly", owner: "Revenue Officer" },
  { name: "Defaulter list — > ₹50,000 dues", period: "Weekly", owner: "Revenue Officer" },
  { name: "Reassessment uplift summary", period: "Monthly", owner: "Commissioner" },
  { name: "Field verification productivity", period: "Weekly", owner: "Zonal Officer" },
  { name: "AI duplicate resolution log", period: "Monthly", owner: "Audit Cell" },
  { name: "Digital channel adoption", period: "Monthly", owner: "Commissioner" },
  { name: "Use-type drift register", period: "Quarterly", owner: "GIS Officer" },
  { name: "Reconciliation exception report", period: "Daily", owner: "Finance" },
];

function ReportsPage() {
  return (
    <AppShell
      title="Reports & MIS"
      subtitle="Scheduled reports, scenario analysis, and audit-ready exports"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <StatCard label="FY collection (proj.)" value={formatCr(298.4)} tone="emerald" hint="Target ₹320 Cr" />
        <StatCard label="Recovery from AI" value={formatCr(38.4)} tone="gold" />
        <StatCard label="Reports auto-generated" value="142 / month" />
        <StatCard label="Audit queries pending" value="3" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Annual revenue trajectory" description="Collected + AI-recovered (₹ Cr)" className="xl:col-span-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={COLLECTION_TREND}>
                <defs>
                  <linearGradient id="cl" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--navy)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="var(--navy)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="rc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--emerald)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="var(--emerald)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="collected" stroke="var(--navy)" fill="url(#cl)" strokeWidth={2} />
                <Area type="monotone" dataKey="recovered" stroke="var(--emerald)" fill="url(#rc)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Scenario planner" description="What-if revenue scenarios">
          <ul className="space-y-3 text-sm">
            <li className="p-3 rounded-md border">
              <div className="flex justify-between font-medium"><span>Conservative</span><span className="tabular-nums text-emerald">+₹42 Cr</span></div>
              <div className="text-xs text-muted-foreground">15% recovery of identified leakage</div>
            </li>
            <li className="p-3 rounded-md border bg-emerald/5 border-emerald/30">
              <div className="flex justify-between font-medium"><span>Base case</span><span className="tabular-nums text-emerald">+₹96 Cr</span></div>
              <div className="text-xs text-muted-foreground">35% recovery + 12,000 new registrations</div>
            </li>
            <li className="p-3 rounded-md border">
              <div className="flex justify-between font-medium"><span>Aggressive</span><span className="tabular-nums text-emerald">+₹158 Cr</span></div>
              <div className="text-xs text-muted-foreground">55% recovery + ward-wide reassessment</div>
            </li>
          </ul>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-4">
        <SectionCard title="Standard reports" className="xl:col-span-2" description="Pre-built and scheduled">
          <div className="overflow-x-auto -mx-5">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted-foreground border-b">
                  <th className="py-2 px-3">Report</th>
                  <th className="py-2 px-3">Frequency</th>
                  <th className="py-2 px-3">Owner</th>
                  <th className="py-2 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {REPORTS.map((r) => (
                  <tr key={r.name} className="border-b last:border-0 hover:bg-accent/40">
                    <td className="py-2.5 px-3">
                      <FileText className="size-4 inline mr-2 text-muted-foreground" />
                      {r.name}
                    </td>
                    <td className="py-2.5 px-3"><Pill tone="muted">{r.period}</Pill></td>
                    <td className="py-2.5 px-3 text-muted-foreground">{r.owner}</td>
                    <td className="py-2.5 px-3 text-right">
                      <button className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded border hover:bg-accent">
                        <Download className="size-3" /> CSV
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard title="Top ward — recovery ranking">
          <ul className="space-y-2 text-sm">
            {[...WARD_PERFORMANCE]
              .sort((a, b) => b.collected - a.collected)
              .slice(0, 6)
              .map((w, i) => (
                <li key={w.ward} className="flex items-center justify-between p-2 rounded hover:bg-accent/40">
                  <div className="flex items-center gap-3">
                    <span className="size-6 rounded-full bg-navy text-navy-foreground text-xs flex items-center justify-center font-medium">{i + 1}</span>
                    <div>
                      <div className="font-medium">{w.ward}</div>
                      <div className="text-[11px] text-muted-foreground">{w.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold tabular-nums">₹{w.collected.toFixed(1)} Cr</div>
                    <div className="text-[11px] text-muted-foreground">{formatINR(w.unregistered)} new</div>
                  </div>
                </li>
              ))}
          </ul>
        </SectionCard>
      </div>
    </AppShell>
  );
}
