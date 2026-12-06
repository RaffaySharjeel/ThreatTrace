import { Suspense } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-shell">
      <Suspense fallback={<aside className="sidebar" />}>
        <Sidebar />
      </Suspense>

      <main className="main-area">
        <Suspense fallback={<header className="topbar" />}>
          <Header />
        </Suspense>

        <div className="page-content">
          <Suspense fallback={<div className="p-6 text-sm text-slate-400">Loading...</div>}>
            {children}
          </Suspense>
        </div>
      </main>
    </div>
  );
}