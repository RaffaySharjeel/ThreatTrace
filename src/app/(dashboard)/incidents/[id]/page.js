"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Siren,
  UserRound,
  Calendar,
  Tag,
  ShieldAlert,
  FolderSearch,
  Clock,
} from "lucide-react";

const sampleIncidents = {
  "INC-001": {
    id: "INC-001",
    title: "Phishing Campaign Detected",
    category: "Phishing",
    severity: "Critical",
    status: "Open",
    assignee: "Raffay",
    reportedBy: "Security Analyst",
    date: "Nov 03, 2026",
    description:
      "Suspicious phishing emails detected targeting employees with spoofed login portals.",
    indicators: ["192.0.2.45", "malicious-example.test"],
    affectedAssets: ["AST-001 (Main Web Server)", "AST-002 (Employee Workstation)"],
  },
  "INC-002": {
    id: "INC-002",
    title: "Suspicious Login Attempt",
    category: "Unauthorized Access",
    severity: "High",
    status: "Investigating",
    assignee: "Ahmed",
    reportedBy: "Monitoring Service",
    date: "Nov 03, 2026",
    description:
      "Multiple failed authentication attempts detected from external IP ranges.",
    indicators: ["192.0.2.45"],
    affectedAssets: ["AST-003 (Company Database)"],
  },
  "INC-003": {
    id: "INC-003",
    title: "Malware Detection",
    category: "Malware",
    severity: "Medium",
    status: "Resolved",
    assignee: "Ali",
    reportedBy: "Endpoint Agent",
    date: "Nov 02, 2026",
    description:
      "Malicious binary detected and quarantined on a monitored workstation.",
    indicators: ["a1b2c3d4e5f67890"],
    affectedAssets: ["AST-002 (Employee Workstation)"],
  },
};

const severityStyles = {
  Critical: "bg-red-500/10 text-red-400 border-red-500/20",
  High: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  Low: "bg-green-500/10 text-green-400 border-green-500/20",
};

const statusStyles = {
  Open: "bg-blue-500/10 text-blue-400",
  Investigating: "bg-purple-500/10 text-purple-400",
  Resolved: "bg-green-500/10 text-green-400",
};

function IncidentDetailContent() {
  const params = useParams();
  const rawId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const incidentId = decodeURIComponent(rawId || "INC-001").toUpperCase();

  const incident = sampleIncidents[incidentId] || {
    id: incidentId,
    title: `Security Incident ${incidentId}`,
    category: "General Security Event",
    severity: "Medium",
    status: "Open",
    assignee: "Raffay",
    reportedBy: "Security Analyst",
    date: "Nov 03, 2026",
    description:
      "Detailed incident record view. Connect SQL Server backend to load live database records for this incident ID.",
    indicators: ["192.0.2.45"],
    affectedAssets: ["AST-001 (Main Web Server)"],
  };

  return (
    <div className="space-y-8">
      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/incidents"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
        >
          <ArrowLeft size={17} />
          Back to Incidents
        </Link>

        <Link
          href="/investigations"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 text-sm font-medium text-white transition"
        >
          <FolderSearch size={16} />
          View Investigations
        </Link>
      </div>

      {/* Header Card */}
      <section className="surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm font-mono text-blue-400">{incident.id}</span>
              <span
                className={`text-xs px-2.5 py-1 rounded-md border ${
                  severityStyles[incident.severity] || severityStyles.Medium
                }`}
              >
                {incident.severity}
              </span>
              <span
                className={`text-xs px-2.5 py-1 rounded-md ${
                  statusStyles[incident.status] || statusStyles.Open
                }`}
              >
                {incident.status}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-white">{incident.title}</h1>
            <p className="text-sm text-slate-400 mt-2">{incident.description}</p>
          </div>

          <div className="p-3 rounded-xl bg-red-500/10 text-red-400">
            <Siren size={24} />
          </div>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <Tag size={17} className="text-blue-400" />
            <div>
              <p className="text-xs text-slate-500">Category</p>
              <p className="text-sm text-slate-200">{incident.category}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <UserRound size={17} className="text-cyan-400" />
            <div>
              <p className="text-xs text-slate-500">Assigned Analyst</p>
              <p className="text-sm text-slate-200">{incident.assignee}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Calendar size={17} className="text-purple-400" />
            <div>
              <p className="text-xs text-slate-500">Reported Date</p>
              <p className="text-sm text-slate-200">{incident.date}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock size={17} className="text-emerald-400" />
            <div>
              <p className="text-xs text-slate-500">Reported By</p>
              <p className="text-sm text-slate-200">{incident.reportedBy}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Linked Indicators & Assets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="surface p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <ShieldAlert size={18} className="text-blue-400" />
            <h2 className="font-semibold text-white">Linked Indicators (IoCs)</h2>
          </div>

          <div className="space-y-2.5">
            {incident.indicators.map((ioc, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-sm font-mono text-slate-200"
              >
                <span>{ioc}</span>
                <Link
                  href="/threats"
                  className="text-xs font-sans text-blue-400 hover:text-blue-300"
                >
                  Inspect
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="surface p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <Siren size={18} className="text-orange-400" />
            <h2 className="font-semibold text-white">Affected Assets</h2>
          </div>

          <div className="space-y-2.5">
            {incident.affectedAssets.map((asset, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-sm text-slate-200"
              >
                <span>{asset}</span>
                <Link
                  href="/assets"
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  View Asset
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function IncidentDetailPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-400">Loading incident details...</div>}>
      <IncidentDetailContent />
    </Suspense>
  );
}