"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiFetch, ApiError } from "@/lib/api";
import type { TaskPriority, WorkspacePreferences } from "@/types/workspace";

export default function SettingsPage() {
  const [prefs, setPrefs] = useState<WorkspacePreferences>({
    theme: "light",
    compact_mode: false,
    default_task_priority: "medium",
    daily_digest_enabled: true,
  });
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    apiFetch<WorkspacePreferences>("/api/preferences")
      .then((data) => {
        if (!active) return;
        setPrefs(data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof ApiError && err.status === 401
            ? "Please sign in at /auth to manage your preferences."
            : "Could not load preferences from backend."
        );
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const updated = await apiFetch<WorkspacePreferences>("/api/preferences", {
        method: "PATCH",
        body: JSON.stringify(prefs),
      });
      setPrefs(updated);
      setStatus("Preferences saved.");
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save preferences.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="font-serif text-3xl font-bold text-[#1E242B]">Settings</h1>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
          {error}
        </p>
      )}
      {status && (
        <p className="text-sm text-emerald-700 bg-emerald-50 p-3 rounded-lg border border-emerald-200">
          {status}
        </p>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Workspace Preferences</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Theme</label>
              <select
                value={prefs.theme}
                onChange={(e) =>
                  setPrefs((p) => ({
                    ...p,
                    theme: e.target.value as WorkspacePreferences["theme"],
                  }))
                }
                className="h-9 rounded-md border px-3 text-sm bg-white"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Default Task Priority</label>
              <select
                value={prefs.default_task_priority}
                onChange={(e) =>
                  setPrefs((p) => ({
                    ...p,
                    default_task_priority: e.target.value as TaskPriority,
                  }))
                }
                className="h-9 rounded-md border px-3 text-sm bg-white"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <label className="flex items-center justify-between text-sm font-medium">
              <span>Compact Mode</span>
              <input
                type="checkbox"
                checked={prefs.compact_mode}
                onChange={(e) =>
                  setPrefs((p) => ({ ...p, compact_mode: e.target.checked }))
                }
                className="h-4 w-4"
              />
            </label>

            <label className="flex items-center justify-between text-sm font-medium">
              <span>Daily Digest Enabled</span>
              <input
                type="checkbox"
                checked={prefs.daily_digest_enabled}
                onChange={(e) =>
                  setPrefs((p) => ({ ...p, daily_digest_enabled: e.target.checked }))
                }
                className="h-4 w-4"
              />
            </label>

            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Preferences"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
