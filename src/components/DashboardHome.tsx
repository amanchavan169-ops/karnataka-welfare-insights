import { BarElement, CategoryScale, LinearScale, Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { districts, schemes } from "@/data/dashboardData";

// ✅ ADD THESE
import { useEffect, useState } from "react";
import { fetchData } from "../api";

ChartJS.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend);

const DashboardHome = () => {

  // ✅ ADD THIS (STEP 1.2)
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData().then(res => {
      console.log("DATA FROM BACKEND:", res);  // 👈 IMPORTANT
      setData(res);
    });
  }, []);

  // ❗ KEEP OLD CODE SAME (DO NOT CHANGE YET)
  const sorted = [...districts].sort((a, b) => b.overallUtilization - a.overallUtilization);
  const top10 = sorted.slice(0, 10).reverse();

  const greenCount = districts.filter(d => d.coverageGapScore >= 0.75).length;
  const yellowCount = districts.filter(d => d.coverageGapScore >= 0.5 && d.coverageGapScore < 0.75).length;
  const redCount = districts.filter(d => d.coverageGapScore < 0.5).length;
  const avgCoverage = Math.round(districts.reduce((s, d) => s + d.overallUtilization, 0) / districts.length);

  return (
    <div>
      <h4 className="mb-4" style={{ fontWeight: 700, color: "hsl(var(--foreground))" }}>Dashboard Overview</h4>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
        <div className="stat-card stat-card--blue">
          <div className="stat-card__value" style={{ color: "hsl(210,80%,55%)" }}>{districts.length}</div>
          <div className="stat-card__label">Total Districts Analyzed</div>
        </div>
        <div className="stat-card stat-card--green">
          <div className="stat-card__value" style={{ color: "hsl(145,60%,45%)" }}>{schemes.length}</div>
          <div className="stat-card__label">Total Schemes Tracked</div>
        </div>
        <div className="stat-card stat-card--orange">
          <div className="stat-card__value" style={{ color: "hsl(30,85%,55%)" }}>{avgCoverage}%</div>
          <div className="stat-card__label">Average State Coverage</div>
        </div>
        <div className="stat-card stat-card--red">
          <div className="stat-card__value" style={{ color: "hsl(0,72%,55%)" }}>{redCount}</div>
          <div className="stat-card__label">Districts in Red Zone</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        <div className="chart-container">
          <h6 style={{ fontWeight: 600, marginBottom: "1rem" }}>Top 10 Districts by Scheme Utilization (%)</h6>
          <Bar
            data={{
              labels: top10.map(d => d.name),
              datasets: [{
                label: "Utilization %",
                data: top10.map(d => d.overallUtilization),
                backgroundColor: top10.map(d =>
                  d.overallUtilization >= 75 ? "hsl(145,60%,45%)" :
                  d.overallUtilization >= 50 ? "hsl(45,90%,55%)" : "hsl(0,72%,55%)"
                ),
                borderRadius: 4,
              }],
            }}
            options={{
              indexAxis: "y",
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { x: { max: 100, grid: { color: "hsl(220,15%,92%)" } }, y: { grid: { display: false } } },
            }}
          />
        </div>
        <div className="chart-container">
          <h6 style={{ fontWeight: 600, marginBottom: "1rem" }}>Districts by Coverage Gap Zone</h6>
          <div style={{ maxWidth: 320, margin: "0 auto" }}>
            <Doughnut
              data={{
                labels: [`Green Zone (>${75}%): ${greenCount}`, `Yellow Zone (50-75%): ${yellowCount}`, `Red Zone (<50%): ${redCount}`],
                datasets: [{
                  data: [greenCount, yellowCount, redCount],
                  backgroundColor: ["hsl(145,60%,45%)", "hsl(45,90%,55%)", "hsl(0,72%,55%)"],
                  borderWidth: 2,
                }],
              }}
              options={{ responsive: true, plugins: { legend: { position: "bottom" } } }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
