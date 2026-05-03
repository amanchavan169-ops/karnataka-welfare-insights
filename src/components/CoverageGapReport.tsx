import { useState } from "react";
import { districts } from "@/data/dashboardData";

type Filter = "all" | "red" | "yellow" | "green";

const CoverageGapReport = () => {
  const [filter, setFilter] = useState<Filter>("all");

  const sorted = [...districts].sort((a, b) => a.coverageGapScore - b.coverageGapScore);

  const filtered = sorted.filter(d => {
    if (filter === "red") return d.coverageGapScore < 0.5;
    if (filter === "yellow") return d.coverageGapScore >= 0.5 && d.coverageGapScore < 0.75;
    if (filter === "green") return d.coverageGapScore >= 0.75;
    return true;
  });

  const getZone = (s: number) => s < 0.5 ? "red" : s < 0.75 ? "yellow" : "green";
  const getRowClass = (s: number) => s < 0.5 ? "row-red" : s < 0.75 ? "row-yellow" : "row-green";
  const getPriority = (s: number) => s < 0.5 ? "Immediate" : s < 0.75 ? "Moderate" : "Low";

  const filters: { label: string; value: Filter }[] = [
    { label: "All Districts", value: "all" },
    { label: "Red Zone Only", value: "red" },
    { label: "Yellow Zone", value: "yellow" },
    { label: "Green Zone", value: "green" },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h4 style={{ fontWeight: 700, color: "hsl(var(--foreground))", margin: 0 }}>
          District Coverage Gap Report — Priority Action Required
        </h4>
        <button style={{
          background: "hsl(220,55%,15%)", color: "white", padding: "0.5rem 1.25rem",
          borderRadius: "var(--radius)", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem"
        }}>
          📄 Export PDF
        </button>
      </div>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem" }}>
        {filters.map(f => (
          <button
            key={f.value}
            className={`filter-btn ${filter === f.value ? "active" : ""}`}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="chart-container" style={{ marginBottom: "1.5rem" }}>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "center" }}>Rank</th>
                <th style={{ textAlign: "left" }}>District</th>
                <th style={{ textAlign: "right" }}>Population</th>
                <th style={{ textAlign: "right" }}>Eligible</th>
                <th style={{ textAlign: "right" }}>Actual</th>
                <th style={{ textAlign: "center" }}>Coverage Score</th>
                <th style={{ textAlign: "left" }}>Most Critical Scheme</th>
                <th style={{ textAlign: "center" }}>Action Priority</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d, i) => (
                <tr key={d.name} className={getRowClass(d.coverageGapScore)}>
                  <td style={{ textAlign: "center" }}>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{d.name}</td>
                  <td style={{ textAlign: "right" }}>{d.population.toLocaleString()}</td>
                  <td style={{ textAlign: "right" }}>{d.eligibleBeneficiaries.toLocaleString()}</td>
                  <td style={{ textAlign: "right" }}>{d.actualBeneficiaries.toLocaleString()}</td>
                  <td style={{ textAlign: "center" }}>
                    <span className={`badge-${getZone(d.coverageGapScore)}`}
                      style={{ padding: "3px 10px", borderRadius: "2rem", fontSize: "0.8rem", fontWeight: 600 }}>
                      {d.coverageGapScore.toFixed(2)}
                    </span>
                  </td>
                  <td>{d.topUnderperformingScheme}</td>
                  <td style={{ textAlign: "center" }}>
                    <span style={{
                      fontWeight: 600, fontSize: "0.8rem",
                      color: d.coverageGapScore < 0.5 ? "hsl(0,72%,45%)" : d.coverageGapScore < 0.75 ? "hsl(30,85%,40%)" : "hsl(145,60%,35%)"
                    }}>
                      {getPriority(d.coverageGapScore)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="summary-box">
        <p style={{ margin: "0 0 8px", fontSize: "1rem" }}>
          <strong>📊 Total estimated unreached beneficiaries across Karnataka:</strong>{" "}
          {((districts.reduce((s, d) => s + (d.eligibleBeneficiaries - d.actualBeneficiaries), 0)) / 100000).toFixed(1)} lakh people
        </p>
        <p style={{ margin: 0, fontSize: "1rem" }}>
          <strong>🚨 Priority districts requiring immediate intervention:</strong>{" "}
          {[...districts].sort((a, b) => a.coverageGapScore - b.coverageGapScore).slice(0, 5).map(d => d.name).join(", ")}
        </p>
      </div>
    </div>
  );
};

export default CoverageGapReport;
