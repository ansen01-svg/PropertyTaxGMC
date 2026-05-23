import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, SectionCard, StatCard } from "@/components/app-shell";
import { formatINR } from "@/lib/mock-data";
import { ArrowRight, Calculator } from "lucide-react";

export const Route = createFileRoute("/assessment")({
  head: () => ({
    meta: [
      { title: "Automated Tax Estimation — GMC" },
      { name: "description", content: "Configurable tax estimation engine for property tax assessment." },
    ],
  }),
  component: AssessmentPage,
});

const USE_TYPE_RATE: Record<string, number> = {
  Residential: 14,
  Commercial: 32,
  Mixed: 22,
  Industrial: 24,
  Institutional: 10,
};
const AGE_FACTOR: Record<string, number> = { "0-10": 1.0, "10-25": 0.9, "25-50": 0.8, "50+": 0.7 };
const ZONE_FACTOR: Record<string, number> = { A: 1.4, B: 1.2, C: 1.0, D: 0.85 };

function AssessmentPage() {
  const [useType, setUseType] = useState("Residential");
  const [zone, setZone] = useState("B");
  const [age, setAge] = useState("10-25");
  const [area, setArea] = useState(1800);
  const [floors, setFloors] = useState(2);
  const [parking, setParking] = useState(true);

  const base = USE_TYPE_RATE[useType] * area * AGE_FACTOR[age] * ZONE_FACTOR[zone];
  const floorAdj = base * (1 + (floors - 1) * 0.08);
  const parkingAdj = floorAdj + (parking ? 1200 : 0);
  const annualTax = Math.round(parkingAdj);
  const declaredTax = Math.round(annualTax * 0.62);
  const gap = annualTax - declaredTax;

  return (
    <AppShell
      title="Automated Tax Estimation Engine"
      subtitle="Configurable rule engine · Same logic powers bulk reassessment and ward-level scenarios"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <StatCard label="Properties reassessed (30d)" value="12,488" tone="emerald" />
        <StatCard label="Avg uplift per property" value="₹4,820" tone="gold" />
        <StatCard label="Reassessment revenue (FY)" value="₹38.4 Cr" tone="emerald" />
        <StatCard label="Disputes raised" value="412" hint="< 3.3% of reassessments" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Estimator" description="Single-property what-if" className="xl:col-span-1">
          <div className="space-y-3 text-sm">
            <Field label="Use type">
              <select className="w-full border rounded-md px-2 py-1.5 bg-background" value={useType} onChange={(e) => setUseType(e.target.value)}>
                {Object.keys(USE_TYPE_RATE).map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </Field>
            <Field label="Zone (location value)">
              <select className="w-full border rounded-md px-2 py-1.5 bg-background" value={zone} onChange={(e) => setZone(e.target.value)}>
                {Object.keys(ZONE_FACTOR).map((z) => (
                  <option key={z}>Zone {z}</option>
                ))}
              </select>
            </Field>
            <Field label="Building age">
              <select className="w-full border rounded-md px-2 py-1.5 bg-background" value={age} onChange={(e) => setAge(e.target.value)}>
                {Object.keys(AGE_FACTOR).map((a) => (
                  <option key={a}>{a} yrs</option>
                ))}
              </select>
            </Field>
            <Field label={`Built-up area: ${formatINR(area)} sqft`}>
              <input type="range" min={400} max={10000} step={50} value={area} onChange={(e) => setArea(+e.target.value)} className="w-full" />
            </Field>
            <Field label={`Floors: ${floors}`}>
              <input type="range" min={1} max={8} value={floors} onChange={(e) => setFloors(+e.target.value)} className="w-full" />
            </Field>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={parking} onChange={(e) => setParking(e.target.checked)} />
              Covered parking
            </label>
          </div>
        </SectionCard>

        <SectionCard title="Estimation Breakdown" description="Transparent calculation trail" className="xl:col-span-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-accent/40 rounded-md p-4">
              <div className="text-xs uppercase text-muted-foreground">Currently declared</div>
              <div className="text-2xl font-semibold tabular-nums mt-1">₹{formatINR(declaredTax)}</div>
              <div className="text-xs text-muted-foreground mt-1">As per existing GMC roll</div>
            </div>
            <div className="rounded-md p-4 bg-emerald/10 border border-emerald/30">
              <div className="text-xs uppercase text-emerald">Estimated correct tax</div>
              <div className="text-2xl font-semibold tabular-nums mt-1 text-emerald">₹{formatINR(annualTax)}</div>
              <div className="text-xs text-emerald/80 mt-1">
                Gap of ₹{formatINR(gap)} ({Math.round((gap / annualTax) * 100)}%)
              </div>
            </div>
          </div>

          <ol className="mt-5 space-y-2 text-sm">
            <Step label="Base rate" detail={`${useType} → ₹${USE_TYPE_RATE[useType]}/sqft`} value={`₹${formatINR(USE_TYPE_RATE[useType] * area)}`} />
            <Step label="Age factor" detail={`× ${AGE_FACTOR[age]}`} value={`₹${formatINR(Math.round(USE_TYPE_RATE[useType] * area * AGE_FACTOR[age]))}`} />
            <Step label="Zone factor" detail={`Zone ${zone} × ${ZONE_FACTOR[zone]}`} value={`₹${formatINR(Math.round(base))}`} />
            <Step label="Floor adjustment" detail={`${floors} floor(s), +8% per addl.`} value={`₹${formatINR(Math.round(floorAdj))}`} />
            <Step label="Parking" detail={parking ? "+₹1,200 fixed" : "—"} value={`₹${formatINR(annualTax)}`} highlight />
          </ol>

          <div className="mt-5 flex gap-2">
            <button className="text-sm px-4 py-2 rounded-md bg-navy text-navy-foreground inline-flex items-center gap-2">
              <Calculator className="size-4" /> Save assessment draft
            </button>
            <button className="text-sm px-4 py-2 rounded-md border hover:bg-accent inline-flex items-center gap-2">
              Send notice <ArrowRight className="size-4" />
            </button>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      {children}
    </div>
  );
}
function Step({ label, detail, value, highlight }: { label: string; detail: string; value: string; highlight?: boolean }) {
  return (
    <li className={`flex items-center justify-between py-2 border-b last:border-0 ${highlight ? "font-semibold text-emerald" : ""}`}>
      <div>
        <div className="text-sm">{label}</div>
        <div className="text-xs text-muted-foreground">{detail}</div>
      </div>
      <div className="tabular-nums">{value}</div>
    </li>
  );
}
