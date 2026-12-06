import { Suspense } from "react";
import IncidentDetailClient from "@/components/incidents/IncidentDetailClient";

export function generateStaticParams() {
  return [{ id: "INC-001" }, { id: "INC-002" }, { id: "INC-003" }];
}

export default function IncidentDetailPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-400">Loading...</div>}>
      <IncidentDetailClient />
    </Suspense>
  );
}