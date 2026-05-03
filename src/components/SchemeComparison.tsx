import { useState } from "react";
import { BarElement, CategoryScale, LinearScale, PointElement, LineElement, Chart as ChartJS, Tooltip, Legend } from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import { districts, schemes, trendData, trendYears } from "@/data/dashboardData";

ChartJS.register(BarElement, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const SchemeComparison = () => {
  const [selected, setSelected] = useState(schemes[0]);

  // Build district-level data for selected scheme
  const districtSchemeData = districts
    .map(d => {
      const sd = d.schemeData[selected];
      if (!sd) return null;
      const pct = Math.round((sd.actual / sd.eligible) * 100);
      return { ...d, eligible: sd.eligible, actual: sd.actual, pct };
    })
    .filter(Boolean)
    .sort((a, b) => a!.pct - b!.pct) as { name: string; eligible: number; actual: number; pct: number }[];

  const trend = trendData[selected] || [0, 0, 0, 0, 0, 0];

  return (
    <div>
      <h4 className="mb-4" style={{ fontWeight: 700, color: "hsl(var(--foreground))" }}>Scheme Comparison</h4>

      <div style={{ marginBottom: "1.5rem" }}>
        <label style={{ fontWeight: 600, marginRight: 8, fontSize: "0.9rem" }}>Select Scheme:</label>
        <select
          value={selected}
          onChange={e => setSelected(e.target.value)}
          style={{ padding: "0.5rem 1rem", borderRadius: "var(--radius)", border: "1px solid hsl(220,15%,88%)", fontSize: "0.9rem", minWidth: 280 }}
        >
          {schemes.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
        <div className="chart-container">
          <h6 style={{ fontWeight: 600, marginBottom: "1rem" }}>District-wise Coverage — {selected}</h6>
          <Bar
            data={{
              labels: districtSchemeData.map(d => d.name),
              datasets: [{
                label: "Coverage %",
                data: districtSchemeData.map(d => d.pct),
                backgroundColor: districtSchemeData.map(d =>
                  d.pct >= 75 ? "hsl(145,60%,45%)" : d.pct >= 50 ? "hsl(45,90%,55%)" : "hsl(0,72%,55%)"
                ),
                borderRadius: 4,
              }],
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { max: 100, grid: { color: "hsl(220,15%,92%)" } }, x: { grid: { display: false } } },
            }}
          />
        </div>
        <div className="chart-container">
          <h6 style={{ fontWeight: 600, marginBottom: "1rem" }}>Year-wise Beneficiary Trend — {selected}</h6>
          <Line
            data={{
              labels: ["2019", "2020", "2021", "2022", "2023", "2024"],
              datasets: [{
                label: "Beneficiaries",
                data: trend,
                borderColor: "hsl(220,60%,30%)",
                backgroundColor: "hsl(220,60%,30%,0.1)",
                fill: true,
                tension: 0.3,
                pointRadius: 5,
              }],
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { grid: { color: "hsl(220,15%,92%)" } }, x: { grid: { display: false } } },
            }}
          />
        </div>
      </div>

      <div className="chart-container">
        <h6 style={{ fontWeight: 600, marginBottom: "1rem" }}>Detailed Coverage Table — {selected}</h6>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>District</th>
                <th style={{ textAlign: "right" }}>Eligible Population</th>
                <th style={{ textAlign: "right" }}>Actual Beneficiaries</th>
                <th style={{ textAlign: "right" }}>Coverage %</th>
                <th style={{ textAlign: "center" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {districtSchemeData.map((d, i) => (
                <tr key={d.name} style={{ background: i % 2 === 0 ? "hsl(0,0%,100%)" : "hsl(220,15%,97%)" }}>
                  <td>{d.name}</td>
                  <td style={{ textAlign: "right" }}>{d.eligible.toLocaleString()}</td>
                  <td style={{ textAlign: "right" }}>{d.actual.toLocaleString()}</td>
                  <td style={{ textAlign: "right" }}>{d.pct}%</td>
                  <td style={{ textAlign: "center" }}>
                    <span className={d.pct >= 75 ? "badge-green" : d.pct >= 50 ? "badge-yellow" : "badge-red"}
                      style={{ padding: "3px 10px", borderRadius: "2rem", fontSize: "0.8rem", fontWeight: 600 }}>
                      {d.pct >= 75 ? "Good" : d.pct >= 50 ? "Average" : "Critical"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SchemeComparison;
