import Link from "next/link";
import { ArrowLeft, ShieldAlert, Radar, Activity } from "lucide-react";

export function generateStaticParams() {
  return [{ id: "IOC-001" }, { id: "IOC-002" }, { id: "IOC-003" }];
}

const sampleIndicators = {
  "IOC-001": {
    id: "IOC-001",
    type: "IP Address",
    value: "192.0.2.45",
    severity: "Critical",
    confidence: "95%",
    status: "Active",
    source: "Manual Entry",
  },
  "IOC-002": {
    id: "IOC-002",
    type: "Domain",
    value: "malicious-example.test",
    severity: "High",
    confidence: "88%",
    status: "Active",
    source: "Threat Feed",
  },
  "IOC-003": {
    id: "IOC-003",
    type: "File Hash",
    value: "a1b2c3d4e5f67890",
    severity: "Medium",
    confidence: "76%",
    status: "Active",
    source: "Manual Entry",
  },
};

export default async function ThreatDetailPage({ params }) {
  const { id } = await params;
  const normalizedId = decodeURIComponent(id || "IOC-001").toUpperCase();

  const indicator = sampleIndicators[normalizedId] || {
    id: normalizedId,
    type: "Indicator",
    value: normalizedId,
    severity: "Medium",
    confidence: "80%",
    status: "Active",
    source: "Manual Entry",
  };

  return (
    <div className="space-y-6">
      <Link
        href="/threats"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to Threat Intelligence
      </Link>

      <section className="surface p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-mono text-blue-400">{indicator.id}</p>
            <h1 className="text-2xl font-bold font-mono text-white mt-1">
              {indicator.value}
            </h1>
          </div>
          <div className="p-3 rounded-xl bg-red-500/10 text-red-400">
            <ShieldAlert size={22} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <Radar size={16} className="text-blue-400" />
            <span>Type: {indicator.type}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <Activity size={16} className="text-cyan-400" />
            <span>Confidence: {indicator.confidence}</span>
          </div>
          <div className="text-slate-300">
            <span>Status: {indicator.status} ({indicator.source})</span>
          </div>
        </div>
      </section>
    </div>
  );
}