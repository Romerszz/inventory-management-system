import { useState, useEffect } from "react";
import { getTransactions } from "../api.js";
import { formatDateTime } from "../utils.js";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    getTransactions()
      .then((r) => setTransactions(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter ? transactions.filter((t) => t.type === filter) : transactions;

  const typeMeta = {
    in:         { label: "↑ Stock In",    cls: "badge-success" },
    out:        { label: "↓ Stock Out",   cls: "badge-danger" },
    adjustment: { label: "≈ Adjustment",  cls: "badge-warning" },
  };

  const counts = {
    in:         transactions.filter((t) => t.type === "in").length,
    out:        transactions.filter((t) => t.type === "out").length,
    adjustment: transactions.filter((t) => t.type === "adjustment").length,
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Transactions</div>
          <div className="page-subtitle">Full stock movement log</div>
        </div>
      </div>

      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 24 }}>
        {[
          ["in", "Total Stock In", counts.in, "var(--success)"],
          ["out", "Total Stock Out", counts.out, "var(--danger)"],
          ["adjustment", "Adjustments", counts.adjustment, "var(--warning)"],
        ].map(([type, label, count, color]) => (
          <div key={type} className="card" style={{ cursor: "pointer", border: filter === type ? `1px solid ${color}` : undefined }}
            onClick={() => setFilter((f) => f === type ? "" : type)}>
            <div style={{ fontSize: 24, fontWeight: 700, color }}>{count}</div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 2 }}>{label}</div>
            {filter === type && <div style={{ fontSize: 11, color, marginTop: 4 }}>● Filtering active</div>}
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontWeight: 600, fontSize: 14 }}>
            {filter ? `Showing: ${typeMeta[filter].label}` : "All Transactions"}
            <span style={{ color: "var(--text-muted)", fontWeight: 400, fontSize: 13, marginLeft: 8 }}>({filtered.length})</span>
          </div>
          {filter && (
            <button className="btn btn-ghost btn-sm" onClick={() => setFilter("")}>✕ Clear Filter</button>
          )}
        </div>

        {loading ? (
          <div style={{ padding: 60, textAlign: "center", color: "var(--text-muted)" }}>Loading…</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state"><div className="icon">◎</div><p>No transactions found.</p></div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Note</th>
                  <th>Date & Time</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => {
                  const meta = typeMeta[t.type];
                  return (
                    <tr key={t.id}>
                      <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{t.id}</td>
                      <td style={{ fontWeight: 500, color: "var(--text-primary)" }}>{t.product_name}</td>
                      <td><span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--accent)" }}>{t.sku}</span></td>
                      <td><span className={`badge ${meta.cls}`}>{meta.label}</span></td>
                      <td>
                        <span style={{
                          fontWeight: 700, fontSize: 15,
                          color: t.type === "in" ? "var(--success)" : t.type === "out" ? "var(--danger)" : "var(--warning)",
                        }}>
                          {t.type === "in" ? "+" : t.type === "out" ? "−" : "≈"}{Math.abs(t.quantity)}
                        </span>
                      </td>
                      <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{t.note || "—"}</td>
                      <td style={{ fontSize: 12, fontFamily: "var(--font-mono)" }}>{formatDateTime(t.created_at)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}