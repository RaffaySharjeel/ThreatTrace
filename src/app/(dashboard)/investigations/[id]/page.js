import { Suspense } from "react";
import InvestigationDetailClient from "@/components/investigations/InvestigationDetailClient";

export function generateStaticParams() {
  return [{ id: "INV-001" }, { id: "INV-002" }, { id: "INV-003" }];
}

export default function InvestigationDetailPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-400">Loading...</div>}>
      <InvestigationDetailClient />
    </Suspense>
  );
}