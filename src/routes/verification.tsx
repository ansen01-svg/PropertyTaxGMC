import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, Pill, SectionCard, StatCard } from "@/components/app-shell";
import { VERIFICATION_CASES } from "@/lib/mock-data";
import { Camera, MapPin, Smartphone, Wifi } from "lucide-react";

export const Route = createFileRoute("/verification")({
  head: () => ({
    meta: [
      { title: "Field Verification — GMC" },
      { name: "description", content: "Mobile field verification with geo-tagged evidence and offline support." },
    ],
  }),
  component: VerificationPage,
});

const STATUS_TONE: Record<string, "emerald" | "gold" | "danger" | "muted"> = {
  Approved: "emerald",
  Submitted: "gold",
  "In Progress": "muted",
  Pending: "muted",
  Rejected: "danger",
};

function VerificationPage() {
  const [selected, setSelected] = useState(VERIFICATION_CASES[0]);

  return (
    <AppShell
      title="Field Verification Workflow"
      subtitle="Mobile-first · Geo-tagged · Works offline · Auto-syncs evidence"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <StatCard label="Cases this month" value="1,244" tone="emerald" delta="+18% MoM" />
        <StatCard label="Avg TAT" value="2.4 days" hint="Target: 3 days" />
        <StatCard label="Approval rate" value="86%" tone="emerald" />
        <StatCard label="Pending sync" value="32" tone="gold" hint="Offline devices" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Case Queue" description="Assigned to your team">
          <div className="space-y-2">
            {VERIFICATION_CASES.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                className={`w-full text-left p-3 rounded-md border hover:bg-accent/40 ${
                  selected.id === c.id ? "border-navy bg-accent/40" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium text-sm">{c.id}</div>
                  <Pill tone={STATUS_TONE[c.status]}>{c.status}</Pill>
                </div>
                <div className="text-xs mt-1">{c.owner}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{c.reason}</div>
                <div className="flex items-center justify-between mt-2 text-[11px] text-muted-foreground">
                  <span>Assigned: {c.assignedTo}</span>
                  <Pill tone={c.priority === "High" ? "danger" : c.priority === "Medium" ? "gold" : "muted"}>
                    {c.priority}
                  </Pill>
                </div>
              </button>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Case Detail" description={selected.pid} className="xl:col-span-1">
          <div className="space-y-4 text-sm">
            <div>
              <div className="text-xs uppercase text-muted-foreground">Owner</div>
              <div className="font-medium">{selected.owner}</div>
              <div className="text-muted-foreground text-xs">{selected.address}</div>
            </div>
            <div>
              <div className="text-xs uppercase text-muted-foreground mb-1">Reason</div>
              <div>{selected.reason}</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="text-muted-foreground">Inspector</div>
                <div className="font-medium">{selected.assignedTo}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Due</div>
                <div className="font-medium">{selected.due}</div>
              </div>
            </div>

            <div>
              <div className="text-xs uppercase text-muted-foreground mb-2">Checklist</div>
              <ul className="space-y-1.5">
                {["Confirm owner identity", "Measure built-up area", "Capture front elevation photo", "Note signage / usage", "GPS lock parcel center"].map((c, i) => (
                  <li key={c} className="flex items-center gap-2 text-sm">
                    <span className={`size-4 rounded-sm border flex items-center justify-center ${i < 3 ? "bg-emerald border-emerald text-white text-[10px]" : ""}`}>
                      {i < 3 ? "✓" : ""}
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square rounded-md bg-gradient-to-br from-accent to-muted border flex items-center justify-center text-muted-foreground">
                  <Camera className="size-5" />
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Mobile App Preview" description="Inspector view (live mirror)">
          <div className="mx-auto w-full max-w-[280px] aspect-[9/19] rounded-[2rem] bg-navy text-navy-foreground p-3 shadow-xl border-4 border-navy">
            <div className="rounded-[1.5rem] h-full bg-background text-foreground overflow-hidden flex flex-col">
              <div className="bg-navy text-navy-foreground p-3">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="flex items-center gap-1"><Wifi className="size-3" /> Offline · 32 cases queued</span>
                  <Smartphone className="size-3" />
                </div>
                <div className="mt-2 font-semibold text-sm">{selected.id}</div>
                <div className="text-[11px] opacity-80">{selected.owner}</div>
              </div>
              <div className="p-3 space-y-2 flex-1 overflow-y-auto text-[11px]">
                <div className="flex items-center gap-1.5 text-emerald">
                  <MapPin className="size-3" /> 26.1445°N, 91.7362°E
                </div>
                <div className="text-muted-foreground">{selected.address}</div>
                <div className="mt-2 font-medium text-foreground">Reassessment reason</div>
                <div className="text-[11px]">{selected.reason}</div>
                <div className="mt-2 grid grid-cols-3 gap-1">
                  <div className="aspect-square rounded bg-emerald/20 flex items-center justify-center">
                    <Camera className="size-3 text-emerald" />
                  </div>
                  <div className="aspect-square rounded bg-emerald/20 flex items-center justify-center">
                    <Camera className="size-3 text-emerald" />
                  </div>
                  <div className="aspect-square rounded border border-dashed flex items-center justify-center text-muted-foreground">
                    <Camera className="size-3" />
                  </div>
                </div>
              </div>
              <div className="p-2 border-t">
                <button className="w-full bg-emerald text-emerald-foreground text-xs py-2 rounded-md">
                  Submit & Sync
                </button>
              </div>
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
