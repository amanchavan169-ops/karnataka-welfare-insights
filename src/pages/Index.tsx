import { useState } from "react";
import { LayoutDashboard, Map, BarChart3, GitBranch, Boxes, FileText } from "lucide-react";
import DashboardHome from "@/components/DashboardHome";
import DistrictMap from "@/components/DistrictMap";
import SchemeComparison from "@/components/SchemeComparison";
import AssociationRules from "@/components/AssociationRules";
import DistrictClusters from "@/components/DistrictClusters";
import CoverageGapReport from "@/components/CoverageGapReport";
import DarkModeToggle from "@/components/DarkModeToggle";

const pages = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "map", label: "District Map", icon: Map },
  { id: "scheme", label: "Scheme Comparison", icon: BarChart3 },
  { id: "association", label: "Association Rules", icon: GitBranch },
  { id: "clusters", label: "District Clusters", icon: Boxes },
  { id: "report", label: "Coverage Gap Report", icon: FileText },
];

const Index = () => {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "white" }}>🏛️ KA Scheme Analyzer</div>
          <div style={{ fontSize: "0.75rem", marginTop: 4, opacity: 0.7 }}>Government of Karnataka</div>
        </div>
        <nav style={{ marginTop: "0.5rem" }}>
          {pages.map(p => (
            <div
              key={p.id}
              className={`sidebar-nav-link ${activePage === p.id ? "active" : ""}`}
              onClick={() => setActivePage(p.id)}
            >
              <p.icon size={18} />
              {p.label}
            </div>
          ))}
        </nav>
      </aside>

      {/* Navbar */}
      <header className="dashboard-navbar">
        <span style={{ fontWeight: 600 }}>Karnataka Government Welfare Scheme Utilization Dashboard</span>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ fontSize: "0.8rem", opacity: 0.8 }}>Last Updated: March 5, 2026</span>
          <DarkModeToggle />
        </div>
      </header>

      {/* Main */}
      <main className="dashboard-main" style={{ flex: 1 }}>
        {activePage === "dashboard" && <DashboardHome />}
        {activePage === "map" && <DistrictMap />}
        {activePage === "scheme" && <SchemeComparison />}
        {activePage === "association" && <AssociationRules />}
        {activePage === "clusters" && <DistrictClusters />}
        {activePage === "report" && <CoverageGapReport />}
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        Karnataka Scheme Utilization Analyzer | Data Source: data.karnataka.gov.in | Academic Project — PDACEK, Kalaburagi | 2025-26
      </footer>
    </div>
  );
};

export default Index;
