"use client";

import { useState } from "react";
import {
  UserRound,
  Bell,
  Monitor,
  ShieldCheck,
  CheckCircle2,
  Save,
} from "lucide-react";

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    fullName: "Raffay Sharjeel",
    email: "raffay@threattrace.io",
    role: "Administrator",
    department: "Security Operations (SOC)",
  });

  const [notifications, setNotifications] = useState({
    criticalIncidents: true,
    newIndicators: true,
    investigationUpdates: true,
    weeklyDigest: false,
  });

  const [preferences, setPreferences] = useState({
    compactTables: false,
    autoRefreshInterval: "30s",
    defaultSeverityFilter: "All",
  });

  const [savedMessage, setSavedMessage] = useState("");

  function handleSave(sectionName) {
    setSavedMessage(`${sectionName} preferences updated for this session.`);
    setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  }

  const inputClass =
    "w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition";

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <section className="flex flex-wrap justify-between items-end gap-4">
        <div>
          <p className="text-sm text-blue-400 mb-2">WORKSPACE CONFIGURATION</p>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Settings</h1>
          <p className="text-sm text-slate-400 mt-2">
            Manage your profile information, alert notifications, and interface preferences.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs text-blue-400">
          <ShieldCheck size={15} />
          {profile.role} Account
        </span>
      </section>

      {/* Feedback Banner */}
      {savedMessage && (
        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
          <CheckCircle2 size={18} />
          <span>{savedMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <section className="surface rounded-xl border border-slate-800 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
              <UserRound size={19} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Profile Information</h2>
              <p className="text-xs text-slate-500">Basic account identity displayed in the workspace</p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSave("Profile");
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs text-slate-400 mb-2">Full Name</label>
              <input
                type="text"
                required
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-2">Email Address</label>
              <input
                type="email"
                required
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-2">Role</label>
                <input
                  type="text"
                  disabled
                  value={profile.role}
                  className={`${inputClass} opacity-70 cursor-not-allowed`}
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-2">Team / Unit</label>
                <input
                  type="text"
                  value={profile.department}
                  onChange={(e) =>
                    setProfile({ ...profile, department: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition"
              >
                <Save size={16} />
                Save Profile
              </button>
            </div>
          </form>
        </section>

        {/* Notification Preferences */}
        <section className="surface rounded-xl border border-slate-800 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Bell size={19} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Notification Preferences</h2>
              <p className="text-xs text-slate-500">Choose which security alerts you want highlighted</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                key: "criticalIncidents",
                title: "Critical & High Severity Incidents",
                desc: "Alert when a high or critical incident is reported or escalated.",
              },
              {
                key: "newIndicators",
                title: "New Threat Indicators (IoCs)",
                desc: "Notify when suspicious IPs, domains, URLs, or hashes are added.",
              },
              {
                key: "investigationUpdates",
                title: "Investigation Status Changes",
                desc: "Track updates on investigations assigned to your team.",
              },
              {
                key: "weeklyDigest",
                title: "Summary Digest",
                desc: "Periodic summary of incidents, assets, and resolved alerts.",
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-start justify-between gap-4 rounded-lg border border-slate-800 bg-slate-900/60 p-3.5 cursor-pointer"
              >
                <div>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={(e) =>
                    setNotifications({
                      ...notifications,
                      [item.key]: e.target.checked,
                    })
                  }
                  className="mt-1 h-4 w-4 shrink-0 rounded border-slate-700 accent-blue-600"
                />
              </label>
            ))}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => handleSave("Notification")}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition"
              >
                <Save size={16} />
                Save Alerts
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Interface Preferences */}
      <section className="surface rounded-xl border border-slate-800 p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
            <Monitor size={19} />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">Interface Preferences</h2>
            <p className="text-xs text-slate-500">Customize dashboard viewing behavior</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-slate-400 mb-2">Refresh Cadence</label>
            <select
              value={preferences.autoRefreshInterval}
              onChange={(e) =>
                setPreferences({ ...preferences, autoRefreshInterval: e.target.value })
              }
              className={inputClass}
            >
              <option value="Manual">Manual</option>
              <option value="30s">Every 30 seconds</option>
              <option value="1m">Every 1 minute</option>
              <option value="5m">Every 5 minutes</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-2">Default Severity Focus</label>
            <select
              value={preferences.defaultSeverityFilter}
              onChange={(e) =>
                setPreferences({
                  ...preferences,
                  defaultSeverityFilter: e.target.value,
                })
              }
              className={inputClass}
            >
              <option value="All">All Severities</option>
              <option value="Critical">Critical Only</option>
              <option value="High">High & Critical</option>
            </select>
          </div>

          <div className="flex items-end">
            <label className="w-full flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-slate-300 cursor-pointer">
              <span>Compact table spacing</span>
              <input
                type="checkbox"
                checked={preferences.compactTables}
                onChange={(e) =>
                  setPreferences({ ...preferences, compactTables: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-700 accent-blue-600"
              />
            </label>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={() => handleSave("Interface")}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition"
          >
            <Save size={16} />
            Save Preferences
          </button>
        </div>
      </section>
    </div>
  );
}