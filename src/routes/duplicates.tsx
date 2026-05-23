import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, Pill, SectionCard, StatCard } from "@/components/app-shell";
import { DUPLICATE_CLUSTERS, formatINR } from "@/lib/mock-data";
import { CheckCircle2, GitMerge, XCircle } from "lucide-react";

export const Route = createFileRoute("/duplicates")({
  head: () => ({
    meta: [
      { title: "AI Duplicate Detection — GMC Property Tax Intelligence" },
      { name: "description", content: "AI-clustered duplicate property records with revenue impact and merge workflow." },
    ],
  }),
  component: DuplicatesPage,
});

function DuplicatesPage() {
  const [selected, setSelected] = useState(DUPLICATE_CLUSTERS[0]);
  const totalImpact = DUPLICATE_CLUSTERS.reduce((s, c) => s + c.revenueImpact, 0);

  return (
    <AppShell
      title="AI Duplicate & Mismatch Detection"
      subtitle="Fuzzy matching + geospatial overlap + identity signals · Human-in-the-loop review"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <StatCard label="Open clusters" value={formatINR(DUPLICATE_CLUSTERS.length * 1203)} tone="danger" />
        <StatCard label="Records in review" value="14,288" tone="gold" />
        <StatCard label="Resolved (30d)" value="2,104" tone="emerald" />
        <StatCard
          label="Revenue impact (sample)"
          value={`₹${(totalImpact / 100000).toFixed(1)} L`}
          tone="emerald"
          hint="Across shown clusters"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Cluster Queue" description="Sorted by revenue impact">
          <ul className="space-y-2">
            {DUPLICATE_CLUSTERS.map((c) => (
              <li
                key={c.id}
                onClick={() => setSelected(c)}
                className={`p-3 rounded-md border cursor-pointer hover:bg-accent/40 ${
                  selected.id === c.id ? "border-navy bg-accent/40" : "border-border"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium text-sm">{c.id}</div>
                  <Pill tone={c.confidence >= 90 ? "danger" : c.confidence >= 80 ? "gold" : "muted"}>
                    {c.confidence}% conf.
                  </Pill>
                </div>
                <div className="text-xs text-muted-foreground mt-1">{c.ward}</div>
                <div className="text-xs mt-2 flex items-center justify-between">
                  <span className="text-muted-foreground">{c.size} records</span>
                  <span className="font-semibold tabular-nums">₹{formatINR(c.revenueImpact)}</span>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          title={`Cluster ${selected.id}`}
          description={selected.reason}
          className="xl:col-span-2"
          right={
            <div className="flex gap-2">
              <button className="text-xs px-3 py-1.5 rounded-md bg-emerald text-emerald-foreground inline-flex items-center gap-1.5">
                <GitMerge className="size-3.5" /> Merge & reassess
              </button>
              <button className="text-xs px-3 py-1.5 rounded-md border inline-flex items-center gap-1.5 hover:bg-accent">
                <XCircle className="size-3.5" /> Mark not duplicate
              </button>
            </div>
          }
        >
          <div className="grid grid-cols-3 gap-3 mb-4 text-sm">
            <Stat label="Records in cluster" value={String(selected.size)} />
            <Stat label="AI confidence" value={`${selected.confidence}%`} />
            <Stat label="Revenue impact" value={`₹${formatINR(selected.revenueImpact)}`} />
          </div>

          <div className="overflow-x-auto -mx-5">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted-foreground border-b border-t">
                  <th className="py-2 px-3">PID</th>
                  <th className="py-2 px-3">Owner</th>
                  <th className="py-2 px-3">Address</th>
                  <th className="py-2 px-3 text-right">Assessed</th>
                  <th className="py-2 px-3">Decision</th>
                </tr>
              </thead>
              <tbody>
                {selected.records.map((r, i) => (
                  <tr key={r.pid} className="border-b last:border-0">
                    <td className="py-3 px-3 font-mono text-[12px]">{r.pid}</td>
                    <td className="py-3 px-3">{r.owner}</td>
                    <td className="py-3 px-3 text-muted-foreground">{r.address}</td>
                    <td className="py-3 px-3 text-right tabular-nums">₹{formatINR(r.assessedTax)}</td>
                    <td className="py-3 px-3">
                      {i === 0 ? (
                        <Pill tone="emerald">
                          <CheckCircle2 className="size-3 mr-1" /> Keep (master)
                        </Pill>
                      ) : (
                        <Pill tone="danger">Merge → master</Pill>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 p-3 rounded-md bg-accent/40 text-xs text-muted-foreground">
            <strong className="text-foreground">Audit trail:</strong> AI suggested cluster on 2026-05-19 ·
            Reviewed by Insp. Borah · Pending approval by Revenue Officer · No tax demand changes will be
            applied automatically.
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-accent/40 rounded-md p-3">
      <div className="text-[11px] uppercase text-muted-foreground">{label}</div>
      <div className="font-semibold tabular-nums">{value}</div>
    </div>
  );
}
