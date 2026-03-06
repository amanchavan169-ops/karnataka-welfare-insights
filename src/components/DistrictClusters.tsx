import { CategoryScale, LinearScale, PointElement, Chart as ChartJS, Tooltip, Legend } from "chart.js";
import { Scatter } from "react-chartjs-2";
import { clusters, districts } from "@/data/dashboardData";

ChartJS.register(CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const clusterColors: Record<string, string> = {
  red: "hsl(0,72%,55%)",
  orange: "hsl(30,85%,55%)",
  yellow: "hsl(45,90%,55%)",
  green: "hsl(145,60%,45%)",
};

const clusterCss: Record<string, string> = {
  red: "cluster-red",
  orange: "cluster-orange",
  yellow: "cluster-yellow",
  green: "cluster-green",
};

const DistrictClusters = () => {
  const scatterDatasets = clusters.map(c => ({
    label: `Cluster ${c.id}: ${c.label}`,
    data: districts.filter(d => d.cluster === c.id).map(d => ({
      x: d.literacyRate,
      y: d.overallUtilization,
      label: d.name,
    })),
    backgroundColor: clusterColors[c.color],
    pointRadius: 8,
    pointHoverRadius: 11,
  }));

  return (
    <div>
      <h4 className="mb-4" style={{ fontWeight: 700, color: "hsl(var(--foreground))" }}>
        K-Means Clustering of Karnataka Districts into 4 Groups
      </h4>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
        {clusters.map(c => (
          <div key={c.id} className={`cluster-card ${clusterCss[c.color]}`}>
            <h6 style={{ fontWeight: 700, margin: "0 0 8px" }}>Cluster {c.id} — {c.label}</h6>
            <p style={{ fontSize: "0.85rem", margin: "0 0 6px" }}>
              <strong>Districts:</strong> {c.districts.join(", ")}
            </p>
            <p style={{ fontSize: "0.85rem", margin: "0 0 6px" }}>
              <strong>Avg Coverage:</strong> {c.avgCoverage}%
            </p>
            <p style={{ fontSize: "0.85rem", margin: "0 0 6px", color: "hsl(220,10%,40%)" }}>
              {c.characteristics}
            </p>
            <p style={{ fontSize: "0.85rem", margin: 0, fontWeight: 600 }}>
              📋 {c.recommendation}
            </p>
          </div>
        ))}
      </div>

      <div className="chart-container">
        <h6 style={{ fontWeight: 600, marginBottom: "1rem" }}>District Scatter — Literacy Rate vs Scheme Coverage</h6>
        <Scatter
          data={{ datasets: scatterDatasets }}
          options={{
            responsive: true,
            plugins: {
              tooltip: {
                callbacks: {
                  label: (ctx) => {
                    const p = ctx.raw as { x: number; y: number; label: string };
                    return `${p.label}: Literacy ${p.x}%, Coverage ${p.y}%`;
                  },
                },
              },
              legend: { position: "bottom" },
            },
            scales: {
              x: { title: { display: true, text: "Literacy Rate (%)" }, grid: { color: "hsl(220,15%,92%)" } },
              y: { title: { display: true, text: "Scheme Coverage (%)" }, grid: { color: "hsl(220,15%,92%)" } },
            },
          }}
        />
      </div>
    </div>
  );
};

export default DistrictClusters;
