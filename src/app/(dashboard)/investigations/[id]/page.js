import Link from "next/link";
import { ArrowLeft, FolderSearch, UserRound, Calendar, ShieldAlert } from "lucide-react";

export function generateStaticParams() {
  return [{ id: "INV-001" }, { id: "INV-002" }, { id: "INV-003" }];
}

const sampleInvestigations = {
  "INV-001": {
    id: "INV-001",
    title: "Phishing Email Investigation",
    incidentId: "INC-001",
    assignee: "Raffay",
    status: "In Progress",
    date: "Nov 03, 2026",
    description: "Investigating suspicious emails targeting employees.",
  },
  "INV-002": {
    id: "INV-002",
    title: "Unauthorized Login Investigation",
    incidentId: "INC-002",
    assignee: "Ahmed",
    status: "Open",
    date: "Nov 03, 2026",
    description: "Reviewing repeated failed login attempts.",
  },
  "INV-003": {
    id: "INV-003",
    title: "Malware Analysis",
    incidentId: "INC-003",
    assignee: "Ali",
    status: "Completed",
    date: "Nov 02, 2026",
    description: "Investigating a malicious file found on an endpoint.",
  },
};

export default async function InvestigationDetailPage({ params }) {
  const { id } = await params;
  const normalizedId = decodeURIComponent(id || "INV-001").toUpperCase();

  const item = sampleInvestigations[normalizedId] || {
    id: normalizedId,
    title: `Investigation ${normalizedId}`,
    incidentId: "N/A",
    assignee: "Raffay",
    status: "Open",
    date: "Nov 03, 2026",
    description: "Investigation case details view.",
  };

  return (
    <div className="space-y-6">
      <Link
        href="/investigations"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to Investigations
      </Link>

      <section className="surface p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-mono text-blue-400">{item.id}</p>
            <h1 className="text-2xl font-bold text-white mt-1">{item.title}</h1>
          </div>
          <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
            <FolderSearch size={22} />
          </div>
        </div>

        <p className="text-sm text-slate-400">{item.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <ShieldAlert size={16} className="text-orange-400" />
            <span>Incident: {item.incidentId}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <UserRound size={16} className="text-cyan-400" />
            <span>{item.assignee}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <Calendar size={16} className="text-purple-400" />
            <span>{item.date}</span>
          </div>
        </div>
      </section>
    </div>
  );
}