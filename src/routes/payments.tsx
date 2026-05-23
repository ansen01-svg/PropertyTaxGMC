import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AppShell, Pill, SectionCard, StatCard } from "@/components/app-shell";
import { PAYMENTS, PAYMENT_METHOD_SPLIT, formatINR } from "@/lib/mock-data";
import { CreditCard, IndianRupee } from "lucide-react";

export const Route = createFileRoute("/payments")({
  head: () => ({
    meta: [
      { title: "Digital Payments — GMC" },
      { name: "description", content: "Digital payment integration and collections monitoring for property tax." },
    ],
  }),
  component: PaymentsPage,
});

const TONE = { Success: "emerald", Pending: "gold", Failed: "danger" } as const;

function PaymentsPage() {
  return (
    <AppShell
      title="Digital Payments & Collections"
      subtitle="UPI · Net Banking · Cards · Counter · Cheque · Reconciliation with GMC finance"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <StatCard label="Collected today" value="₹42.8 L" tone="emerald" />
        <StatCard label="Pending settlement" value="₹6.4 L" tone="gold" />
        <StatCard label="Failed (24h)" value="₹1.2 L" tone="danger" hint="Auto-retry queued" />
        <StatCard label="UPI share" value="48%" tone="emerald" delta="+6.2 pts in 30d" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Channel split" description="Last 30 days" className="xl:col-span-1">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PAYMENT_METHOD_SPLIT} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis dataKey="method" type="category" stroke="var(--muted-foreground)" fontSize={12} width={80} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="value" fill="var(--emerald)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Recent transactions" className="xl:col-span-2" right={<Pill tone="muted">Auto-refresh 30s</Pill>}>
          <div className="overflow-x-auto -mx-5">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted-foreground border-b">
                  <th className="py-2 px-3">Txn ID</th>
                  <th className="py-2 px-3">Property</th>
                  <th className="py-2 px-3">Owner</th>
                  <th className="py-2 px-3">Channel</th>
                  <th className="py-2 px-3 text-right">Amount</th>
                  <th className="py-2 px-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {PAYMENTS.map((p) => (
                  <tr key={p.id} className="border-b last:border-0 hover:bg-accent/40">
                    <td className="py-2.5 px-3 font-mono text-[12px]">{p.id}</td>
                    <td className="py-2.5 px-3 font-mono text-[12px]">{p.pid}</td>
                    <td className="py-2.5 px-3">{p.owner}</td>
                    <td className="py-2.5 px-3 text-muted-foreground">
                      <CreditCard className="size-3 inline mr-1" />
                      {p.method}
                    </td>
                    <td className="py-2.5 px-3 text-right tabular-nums">
                      <IndianRupee className="size-3 inline" />{formatINR(p.amount)}
                    </td>
                    <td className="py-2.5 px-3">
                      <Pill tone={TONE[p.status]}>{p.status}</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <SectionCard title="Defaulter follow-up">
          <ul className="text-sm space-y-3">
            <li className="flex justify-between"><span>Notices generated (7d)</span><span className="font-semibold tabular-nums">2,418</span></li>
            <li className="flex justify-between"><span>Reminders sent (SMS / Email)</span><span className="font-semibold tabular-nums">9,802</span></li>
            <li className="flex justify-between"><span>Recovery this week</span><span className="font-semibold tabular-nums text-emerald">₹2.34 Cr</span></li>
            <li className="flex justify-between"><span>Escalation to legal</span><span className="font-semibold tabular-nums">38</span></li>
          </ul>
        </SectionCard>
        <SectionCard title="Reconciliation" description="With GMC finance ledger">
          <ul className="text-sm space-y-3">
            <li className="flex justify-between"><span>Auto-matched</span><Pill tone="emerald">98.6%</Pill></li>
            <li className="flex justify-between"><span>Manual review</span><Pill tone="gold">1.1%</Pill></li>
            <li className="flex justify-between"><span>Disputed</span><Pill tone="danger">0.3%</Pill></li>
            <li className="text-xs text-muted-foreground pt-2 border-t">Daily settlement file shared at 23:30 IST</li>
          </ul>
        </SectionCard>
        <SectionCard title="Receipt sample">
          <div className="bg-accent/40 rounded-md p-4 text-sm font-mono">
            <div className="text-center font-semibold mb-2">GMC PROPERTY TAX</div>
            <div className="text-center text-xs text-muted-foreground mb-3">Official Receipt</div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between"><span>Receipt</span><span>RCP/2026/0048721</span></div>
              <div className="flex justify-between"><span>PID</span><span>GMC/12/02041</span></div>
              <div className="flex justify-between"><span>Owner</span><span>R. Sharma</span></div>
              <div className="flex justify-between"><span>Period</span><span>FY 2026-27</span></div>
              <div className="flex justify-between border-t pt-1 mt-2 font-semibold"><span>Paid</span><span>₹38,400</span></div>
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
