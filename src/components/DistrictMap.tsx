import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { districts } from "@/data/dashboardData";

// Simplified Karnataka district coordinates (centroids)
const districtCoords: Record<string, [number, number]> = {
  "Bengaluru Urban": [12.97, 77.59],
  "Bengaluru Rural": [13.22, 77.57],
  "Mysuru": [12.30, 76.65],
  "Shivamogga": [13.93, 75.57],
  "Dharwad": [15.46, 75.01],
  "Udupi": [13.34, 74.75],
  "Dakshina Kannada": [12.87, 74.88],
  "Belagavi": [15.85, 74.50],
  "Tumakuru": [13.34, 77.10],
  "Hassan": [13.00, 76.10],
  "Mandya": [12.52, 76.90],
  "Vijayapura": [16.83, 75.71],
  "Ballari": [15.14, 76.92],
  "Chitradurga": [14.23, 76.40],
  "Davangere": [14.47, 75.92],
  "Chamarajanagar": [11.92, 76.94],
  "Koppal": [15.35, 76.15],
  "Bidar": [17.91, 77.52],
  "Raichur": [16.20, 77.36],
  "Kalaburagi": [17.33, 76.83],
  "Yadgir": [16.77, 77.14],
  "Bagalkot": [16.18, 75.70],
  "Chikkaballapur": [13.43, 77.73],
  "Chikkamagaluru": [13.32, 75.77],
  "Gadag": [15.43, 75.63],
  "Haveri": [14.79, 75.40],
  "Kodagu": [12.42, 75.74],
  "Kolar": [13.13, 78.13],
  "Ramanagara": [12.72, 77.28],
  "Uttara Kannada": [14.80, 74.13],
};

const getColor = (score: number) => {
  if (score >= 0.75) return "#1a8a3f";
  if (score >= 0.60) return "#4caf50";
  if (score >= 0.45) return "#ffc107";
  if (score >= 0.30) return "#ff9800";
  return "#e53935";
};

const DistrictMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || map) return;

    const m = L.map(mapRef.current).setView([15.3, 76.5], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© OpenStreetMap',
    }).addTo(m);

    districts.forEach(d => {
      const coords = districtCoords[d.name];
      if (!coords) return;

      const color = getColor(d.coverageGapScore);
      const circle = L.circleMarker(coords, {
        radius: 14,
        fillColor: color,
        color: "#fff",
        weight: 2,
        fillOpacity: 0.85,
      }).addTo(m);

      const schemeNames = Object.keys(d.schemeData).slice(0, 5);
      const schemeValues = schemeNames.map(s => {
        const sd = d.schemeData[s];
        return Math.round((sd.actual / sd.eligible) * 100);
      });
      const barHtml = schemeNames.map((s, i) => {
        const pct = schemeValues[i];
        const barColor = pct >= 75 ? "#4caf50" : pct >= 50 ? "#ffc107" : "#e53935";
        return `<div style="display:flex;align-items:center;gap:4px;margin:2px 0;font-size:11px">
          <span style="width:80px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s.split(' ').slice(0,2).join(' ')}</span>
          <div style="flex:1;background:#eee;height:10px;border-radius:3px"><div style="width:${pct}%;background:${barColor};height:100%;border-radius:3px"></div></div>
          <span>${pct}%</span>
        </div>`;
      }).join('');

      circle.bindPopup(`
        <div style="min-width:240px">
          <h6 style="margin:0 0 8px;font-weight:700">${d.name}</h6>
          <p style="margin:2px 0;font-size:13px"><b>Coverage Score:</b> ${d.coverageGapScore}</p>
          <p style="margin:2px 0;font-size:13px"><b>Top Underperforming:</b> ${d.topUnderperformingScheme}</p>
          <p style="margin:2px 0;font-size:13px"><b>Beneficiaries:</b> ${(d.actualBeneficiaries/100000).toFixed(1)}L / ${(d.eligibleBeneficiaries/100000).toFixed(1)}L eligible</p>
          <hr style="margin:8px 0"/>
          ${barHtml}
        </div>
      `);
    });

    // Legend
    const legend = new L.Control({ position: "bottomright" });
    legend.onAdd = () => {
      const div = L.DomUtil.create("div", "");
      div.style.cssText = "background:white;padding:10px 14px;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,0.2);font-size:12px";
      div.innerHTML = `
        <b style="display:block;margin-bottom:6px">Coverage Score</b>
        ${[
          ["#1a8a3f", "> 0.75"],
          ["#4caf50", "0.60 - 0.75"],
          ["#ffc107", "0.45 - 0.60"],
          ["#ff9800", "0.30 - 0.45"],
          ["#e53935", "< 0.30"],
        ].map(([c, l]) => `<div style="display:flex;align-items:center;gap:6px;margin:3px 0"><span style="width:14px;height:14px;border-radius:50%;background:${c};display:inline-block"></span>${l}</div>`).join('')}
      `;
      return div;
    };
    legend.addTo(m);

    setMap(m);

    // Fix tile rendering when map container becomes visible
    setTimeout(() => m.invalidateSize(), 100);

    return () => { m.remove(); };
  }, []);

  return (
    <div>
      <h4 className="mb-4" style={{ fontWeight: 700, color: "hsl(var(--foreground))" }}>District Map — Coverage Gap Scores</h4>
      <div ref={mapRef} style={{ height: "calc(100vh - 180px)", borderRadius: "var(--radius)" }} />
    </div>
  );
};

export default DistrictMap;
