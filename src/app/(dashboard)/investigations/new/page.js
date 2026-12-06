import Link from "next/link";
import { ArrowLeft, FolderPlus } from "lucide-react";

export default function NewInvestigationPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <Link
        href="/investigations"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to Investigations
      </Link>

      <section className="surface p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
            <FolderPlus size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">New Investigation</h1>
            <p className="text-xs text-slate-400">
              Use the Investigations dashboard modal to create a new case record.
            </p>
          </div>
        </div>

        <Link
          href="/investigations"
          className="inline-block rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 text-sm font-medium text-white"
        >
          Go to Investigations
        </Link>
      </section>
    </div>
  );
}