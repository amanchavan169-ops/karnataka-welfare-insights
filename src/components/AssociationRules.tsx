import { associationRules } from "@/data/dashboardData";

const AssociationRules = () => {
  return (
    <div>
      <h4 className="mb-4" style={{ fontWeight: 700, color: "hsl(var(--foreground))" }}>
        Scheme Co-Underutilization Patterns Found by Apriori Algorithm
      </h4>

      <div className="info-box" style={{ marginBottom: "1.5rem" }}>
        <strong>ℹ️ About This Analysis:</strong> The following patterns show which schemes tend to be underutilized together
        in the same districts. This helps plan combined outreach campaigns.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
        {associationRules.map((rule, i) => (
          <div key={i} className="rule-card">
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div className="rule-if">IF → {rule.if} is low</div>
              <div className="rule-then">THEN → {rule.then} is also low</div>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <span style={{ background: "hsl(210,80%,92%)", color: "hsl(210,80%,30%)", padding: "3px 10px", borderRadius: "2rem", fontSize: "0.8rem", fontWeight: 600 }}>
                  Support: {rule.support}%
                </span>
                <span style={{ background: "hsl(270,60%,92%)", color: "hsl(270,60%,30%)", padding: "3px 10px", borderRadius: "2rem", fontSize: "0.8rem", fontWeight: 600 }}>
                  Confidence: {rule.confidence}%
                </span>
              </div>
              <p style={{ fontSize: "0.85rem", color: "hsl(220,10%,50%)", margin: 0, fontStyle: "italic" }}>
                "{rule.explanation}"
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssociationRules;
