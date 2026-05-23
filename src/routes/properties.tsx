import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell, Pill, SectionCard } from "@/components/app-shell";
import { PROPERTIES, WARDS, formatINR, type Property } from "@/lib/mock-data";
import { Download, Filter } from "lucide-react";

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [
      { title: "Property Records — GMC Property Tax Intelligence" },
      { name: "description", content: "Unified property master with AI flags, assessment gap, and verification status." },
    ],
  }),
  component: PropertiesPage,
});

function PropertiesPage() {
  const [ward, setWard] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Property | null>(null);

  const filtered = useMemo(() => {
    return PROPERTIES.filter(
      (p) =>
        (ward === "all" || p.ward === ward) &&
        (status === "all" || p.status === status) &&
        (q === "" ||
          [p.pid, p.owner, p.address].some((s) => s.toLowerCase().includes(q.toLowerCase()))),
    );
  }, [ward, status, q]);

  return (
    <AppShell
      title="Property Records"
      subtitle={`${formatINR(filtered.length)} of ${formatINR(PROPERTIES.length)} records · AI-flagged shown with reason codes`}
      actions={
        <>
          <Filter className="size-4 text-muted-foreground" />
          <select
            value={ward}
            onChange={(e) => setWard(e.target.value)}
            className="text-sm bg-background border rounded-md px-2 py-1.5"
          >
            <option value="all">All wards</option>
            {WARDS.map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="text-sm bg-background border rounded-md px-2 py-1.5"
          >
            <option value="all">All status</option>
            <option>Registered</option>
            <option>Unregistered</option>
            <option>Under Review</option>
            <option>Flagged</option>
          </select>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search PID, owner, address..."
            className="text-sm bg-background border rounded-md px-3 py-1.5 flex-1 max-w-sm"
          />
          <button className="ml-auto inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md bg-navy text-navy-foreground hover:opacity-90">
            <Download className="size-4" /> Export CSV
          </button>
        </>
      }
    >
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Records" className="xl:col-span-2" description="Click a row to inspect details">
          <div className="overflow-x-auto -mx-5">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted-foreground border-b">
                  <th className="py-2 px-3">PID</th>
                  <th className="py-2 px-3">Owner</th>
                  <th className="py-2 px-3">Use</th>
                  <th className="py-2 px-3 text-right">Built-up</th>
                  <th className="py-2 px-3 text-right">Gap</th>
                  <th className="py-2 px-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 30).map((p) => {
                  const gap = p.estimatedTax - p.assessedTax;
                  const gapPct = Math.round((gap / p.estimatedTax) * 100);
                  return (
                    <tr
                      key={p.id}
                      onClick={() => setSelected(p)}
                      className={`border-b last:border-0 cursor-pointer hover:bg-accent/40 ${
                        selected?.id === p.id ? "bg-accent/60" : ""
                      }`}
                    >
                      <td className="py-2.5 px-3 font-mono text-[12px]">{p.pid}</td>
                      <td className="py-2.5 px-3">
                        <div className="font-medium">{p.owner}</div>
                        <div className="text-[11px] text-muted-foreground truncate max-w-[220px]">
                          {p.address}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-muted-foreground">{p.useType}</td>
                      <td className="py-2.5 px-3 text-right tabular-nums">{formatINR(p.builtUpSqft)} sqft</td>
                      <td className="py-2.5 px-3 text-right tabular-nums">
                        <span className={gapPct > 25 ? "text-destructive font-medium" : "text-muted-foreground"}>
                          {gapPct > 0 ? `+${gapPct}%` : `${gapPct}%`}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <Pill
                          tone={
                            p.status === "Registered"
                              ? "emerald"
                              : p.status === "Flagged"
                              ? "danger"
                              : p.status === "Unregistered"
                              ? "gold"
                              : "muted"
                          }
                        >
                          {p.status}
                        </Pill>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard title="Property Detail" description={selected ? selected.pid : "Select a record"}>
          {!selected ? (
            <div className="text-sm text-muted-foreground py-10 text-center">
              No property selected.
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <div className="text-lg font-semibold">{selected.owner}</div>
                <div className="text-sm text-muted-foreground">{selected.address}</div>
                <div className="mt-1 flex gap-1.5">
                  <Pill tone="muted">{selected.ward}</Pill>
                  <Pill tone="muted">{selected.useType}</Pill>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-sm">
                <Kv k="Built-up area" v={`${formatINR(selected.builtUpSqft)} sqft`} />
                <Kv k="Declared area" v={`${formatINR(selected.declaredSqft)} sqft`} />
                <Kv k="Assessed tax" v={`₹${formatINR(selected.assessedTax)}`} />
                <Kv k="Estimated tax" v={`₹${formatINR(selected.estimatedTax)}`} highlight />
                <Kv k="Last verified" v={selected.lastVerified} />
                <Kv k="AI confidence" v={`${selected.confidence}%`} />
              </dl>

              {selected.flags.length > 0 && (
                <div>
                  <div className="text-xs uppercase text-muted-foreground mb-1.5">AI Flags</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.flags.map((f) => (
                      <Pill key={f} tone="danger">
                        {f}
                      </Pill>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-2 border-t">
                <button className="flex-1 text-sm py-2 rounded-md bg-emerald text-emerald-foreground hover:opacity-90">
                  Send for verification
                </button>
                <button className="text-sm px-3 py-2 rounded-md border hover:bg-accent">
                  View on map
                </button>
              </div>
            </div>
          )}
        </SectionCard>
      </div>
    </AppShell>
  );
}

function Kv({ k, v, highlight }: { k: string; v: string; highlight?: boolean }) {
  return (
    <div>
      <dt className="text-[11px] uppercase text-muted-foreground">{k}</dt>
      <dd className={`tabular-nums ${highlight ? "text-emerald font-semibold" : ""}`}>{v}</dd>
    </div>
  );
}
