"use client";

import { useState, useEffect, useMemo } from "react";
import TopBar from "@/components/layout/TopBar";
import PageHeader from "@/components/layout/PageHeader";
import Footer from "@/components/layout/Footer";
import StatsGrid from "@/components/dashboard/StatsGrid";
import FilterBar from "@/components/dashboard/FilterBar";
import PipelineTable from "@/components/dashboard/PipelineTable";
import Timeline from "@/components/dashboard/Timeline";
import SetupModal from "@/components/SetupModal";
import { Application, ApplicationStatus, TrackerData } from "@/types";
import { loadData, saveData } from "@/lib/storage";

export default function Home() {
  const [data, setData] = useState<TrackerData | null>(null);
  const [showSetup, setShowSetup] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | null>(null);

  useEffect(() => {
    const loaded = loadData();
    setData(loaded);
    if (!loaded.studentName) setShowSetup(true);
  }, []);

  function persist(updated: TrackerData) {
    setData(updated);
    saveData(updated);
  }

  function handleSetup(name: string) {
    const updated = { ...(data ?? { applications: [], events: [] }), studentName: name };
    persist(updated);
    setShowSetup(false);
  }

  function addApplication(app: Application) {
    if (!data) return;
    persist({ ...data, applications: [app, ...data.applications] });
  }

  function updateApplicationStatus(id: string, status: Application["status"]) {
    if (!data) return;
    persist({
      ...data,
      applications: data.applications.map((a) =>
        a.id === id ? { ...a, status } : a
      ),
    });
  }

  function updateApplication(id: string, updates: Partial<Application>) {
    if (!data) return;
    persist({
      ...data,
      applications: data.applications.map((a) =>
        a.id === id ? { ...a, ...updates } : a
      ),
    });
  }

  function deleteApplication(id: string) {
    if (!data) return;
    persist({
      ...data,
      applications: data.applications.filter((a) => a.id !== id),
    });
  }

  function addEvent(event: import("@/types").TimelineEvent) {
    if (!data) return;
    persist({ ...data, events: [...data.events, event] });
  }

  function deleteEvent(id: string) {
    if (!data) return;
    persist({ ...data, events: data.events.filter((e) => e.id !== id) });
  }

  const filteredApplications = useMemo(() => {
    if (!data) return [];
    let apps = data.applications;
    if (statusFilter) {
      apps = apps.filter((a) => a.status === statusFilter);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      apps = apps.filter(
        (a) =>
          a.entity.toLowerCase().includes(q) ||
          a.designation.toLowerCase().includes(q)
      );
    }
    return apps;
  }, [data, search, statusFilter]);

  if (!data) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {showSetup && <SetupModal onSubmit={handleSetup} />}
      <TopBar studentName={data.studentName} onEditName={() => setShowSetup(true)} />

      <main className="flex-1 bg-white p-4 lg:p-8 overflow-y-auto">
        <PageHeader
          studentName={data.studentName}
          onAddApplication={addApplication}
        />
        <StatsGrid applications={filteredApplications} />
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
          <PipelineTable
            applications={filteredApplications}
            onUpdateStatus={updateApplicationStatus}
            onDelete={deleteApplication}
            onUpdateApplication={updateApplication}
          />
          <Timeline
            events={data.events}
            onAddEvent={addEvent}
            onDeleteEvent={deleteEvent}
          />
        </div>

        <Footer />
      </main>
    </div>
  );
}
