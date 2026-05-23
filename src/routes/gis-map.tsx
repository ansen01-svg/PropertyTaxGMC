import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, Pill, SectionCard, StatCard } from "@/components/app-shell";
import { Layers, MapPin, Satellite } from "lucide-react";

export const Route = createFileRoute("/gis-map")({
  head: () => ({
    meta: [
      { title: "GIS Map — GMC Property Tax Intelligence" },
      { name: "description", content: "Geospatial visibility of properties, wards, and unregistered structures." },
    ],
  }),
  component: GISPage,
});

// Stylized GIS map (SVG) — no external map tiles needed.
const PARCELS = Array.from({ length: 90 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 9.7 + n) + 1) / 2);
  const x = 40 + r(1) * 920;
  const y = 40 + r(2) * 520;
  const w = 18 + r(3) * 32;
  const h = 14 + r(4) * 28;
  const cat = r(5);
  return {
    id: i,
    x,
    y,
    w,
    h,
    type:
      cat < 0.55 ? "registered" : cat < 0.78 ? "unregistered" : cat < 0.9 ? "flagged" : "duplicate",
  };
});

const LEGEND = [
  { key: "registered", label: "Registered", fill: "var(--emerald)" },
  { key: "unregistered", label: "Unregistered", fill: "var(--gold)" },
  { key: "flagged", label: "Under-assessed", fill: "var(--destructive)" },
  { key: "duplicate", label: "Duplicate cluster", fill: "var(--navy)" },
];

function GISPage() {
  const [layer, setLayer] = useState<"all" | "registered" | "unregistered" | "flagged" | "duplicate">("all");
  const [basemap, setBasemap] = useState<"street" | "satellite">("street");

  return (
    <AppShell
      title="GIS Property Map"
      subtitle="Ward 12 — Paltan Bazaar · 24,188 parcels · Updated from satellite delta 4 May 2026"
      actions={
        <>
          <Layers className="size-4 text-muted-foreground" />
          {(["all", "registered", "unregistered", "flagged", "duplicate"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLayer(l)}
              className={`text-xs px-2.5 py-1 rounded-md border ${
                layer === l ? "bg-navy text-navy-foreground border-navy" : "bg-background hover:bg-accent"
              }`}
            >
              {l[0].toUpperCase() + l.slice(1)}
            </button>
          ))}
          <div className="ml-auto flex gap-1 border rounded-md p-0.5">
            <button
              onClick={() => setBasemap("street")}
              className={`text-xs px-2 py-1 rounded ${basemap === "street" ? "bg-navy text-navy-foreground" : ""}`}
            >
              <MapPin className="size-3 inline mr-1" /> Street
            </button>
            <button
              onClick={() => setBasemap("satellite")}
              className={`text-xs px-2 py-1 rounded ${basemap === "satellite" ? "bg-navy text-navy-foreground" : ""}`}
            >
              <Satellite className="size-3 inline mr-1" /> Satellite
            </button>
          </div>
        </>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <StatCard label="Parcels mapped" value="24,188" tone="emerald" />
        <StatCard label="Unregistered (new)" value="1,204" tone="gold" />
        <StatCard label="Polygon overlaps" value="318" tone="danger" />
        <StatCard label="Use-type changed" value="612" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        <SectionCard
          title="Map View"
          description="Stylized parcel canvas — click a parcel to inspect"
          className="xl:col-span-3"
        >
          <div
            className="relative rounded-md overflow-hidden border"
            style={{
              background:
                basemap === "satellite"
                  ? "linear-gradient(140deg, oklch(0.28 0.05 150), oklch(0.22 0.04 200))"
                  : "linear-gradient(180deg, oklch(0.97 0.01 90), oklch(0.93 0.02 90))",
            }}
          >
            <svg viewBox="0 0 1000 600" className="w-full h-[520px]">
              {/* Roads */}
              <g stroke={basemap === "satellite" ? "oklch(0.5 0.02 90 / 0.5)" : "oklch(0.75 0.02 90)"} strokeWidth="6" fill="none">
                <path d="M 0 200 Q 400 180 1000 240" />
                <path d="M 0 400 L 1000 420" />
                <path d="M 300 0 Q 320 300 280 600" />
                <path d="M 700 0 L 720 600" />
              </g>
              {/* River */}
              <path
                d="M 0 540 Q 250 500 500 540 T 1000 520 L 1000 600 L 0 600 Z"
                fill={basemap === "satellite" ? "oklch(0.32 0.06 230)" : "oklch(0.82 0.07 230)"}
                opacity="0.7"
              />
              {/* Ward boundary */}
              <rect
                x="20"
                y="20"
                width="960"
                height="560"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="2"
                strokeDasharray="6 4"
                rx="6"
              />
              {/* Parcels */}
              {PARCELS.filter((p) => layer === "all" || p.type === layer).map((p) => {
                const legend = LEGEND.find((l) => l.key === p.type)!;
                return (
                  <rect
                    key={p.id}
                    x={p.x}
                    y={p.y}
                    width={p.w}
                    height={p.h}
                    fill={legend.fill}
                    opacity={0.85}
                    stroke="white"
                    strokeWidth={0.6}
                    rx={1.5}
                  >
                    <title>
                      Parcel #{p.id} — {legend.label}
                    </title>
                  </rect>
                );
              })}
              {/* Labels */}
              <text x="40" y="44" fill={basemap === "satellite" ? "white" : "var(--navy)"} fontSize="12" fontWeight="600">
                Ward 12 — Paltan Bazaar
              </text>
              <text x="40" y="60" fill={basemap === "satellite" ? "white" : "var(--muted-foreground)"} fontSize="10">
                {layer === "all" ? "All layers" : `Filter: ${layer}`}
              </text>
            </svg>

            {/* Legend overlay */}
            <div className="absolute bottom-3 right-3 bg-card/95 backdrop-blur border rounded-md p-3 text-xs space-y-1.5">
              {LEGEND.map((l) => (
                <div key={l.key} className="flex items-center gap-2">
                  <span className="size-3 rounded-sm" style={{ background: l.fill }} />
                  <span>{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Layer Insights">
          <ul className="space-y-3 text-sm">
            <li>
              <div className="font-medium">Satellite delta (last 90 days)</div>
              <div className="text-xs text-muted-foreground">
                1,204 new structures detected outside tax rolls
              </div>
              <div className="mt-1"><Pill tone="gold">Action: dispatch surveyors</Pill></div>
            </li>
            <li>
              <div className="font-medium">Polygon overlap clusters</div>
              <div className="text-xs text-muted-foreground">
                318 cases of &gt;90% parcel overlap — likely duplicates
              </div>
              <div className="mt-1"><Pill tone="danger">Review queue</Pill></div>
            </li>
            <li>
              <div className="font-medium">Use-type drift</div>
              <div className="text-xs text-muted-foreground">
                612 parcels show commercial signage / footfall
              </div>
              <div className="mt-1"><Pill tone="emerald">Reassessment opp.</Pill></div>
            </li>
            <li>
              <div className="font-medium">Boundary corrections</div>
              <div className="text-xs text-muted-foreground">
                47 wards reconciled against revenue village layer
              </div>
            </li>
          </ul>
        </SectionCard>
      </div>
    </AppShell>
  );
}
