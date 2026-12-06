"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Siren, UserRound, Calendar, Tag } from "lucide-react";

const sampleIncidents = {
  "INC-001": {
    id: "INC-001",
    title: "Phishing Campaign Detected",
    category: "Phishing",
    severity: "Critical",
    status: "Open",
    assignee: "Raffay",
    date: "Nov 03, 2026",
    description: "Suspicious phishing emails detected targeting employees.",
  },
  "INC-002": {
    id: "INC-002",
    title: "Suspicious Login Attempt",
    category: "Unauthorized Access",
    severity: "High",
    status: "Investigating",
    assignee: "Ahmed",
    date: "Nov 03, 2026",
    description: "Multiple failed login attempts detected.",
  },
  "INC-003": {
    id: "INC-003",
    title: "Malware Detection",
    category: "Malware",
    severity: "Medium",
    status: "Resolved",
    assignee: "Ali",
    date: "Nov 02, 2026",
    description: "Malicious file detected on a monitored endpoint.",
  },
};

function IncidentDetailContent() {
  const params = useParams();
  const rawId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const incidentId = decodeURIComponent(rawId || "INC-001").toUpperCase();

  const incident = sampleIncidents[incidentId] || {
    id: incidentId,
    title: `Incident ${incidentId}`,
    category: "Security Event",
    severity: "Medium",
    status: "Open",
    assignee: "Raffay",
    date: "Nov 03, 2026",
    description: "Incident details view.",
  };

  return (
    <div className="space-y-6">
      <Link
        href="/incidents"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to Incidents
      </Link>

      <section className="surface p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-mono text-blue-400">{incident.id}</p>
            <h1 className="text-2xl font-bold text-white mt-1">{incident.title}</h1>
          </div>
          <div className="p-3 rounded-xl bg-red-500/10 text-red-400">
            <Siren size={22} />
          </div>
        </div>

        <p className="text-sm text-slate-400">{incident.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <Tag size={16} className="text-blue-400" />
            <span>{incident.category}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <UserRound size={16} className="text-cyan-400" />
            <span>{incident.assignee}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <Calendar size={16} className="text-purple-400" />
            <span>{incident.date}</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function IncidentDetailPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-400">Loading...</div>}>
      <IncidentDetailContent />
    </Suspense>
  );
}