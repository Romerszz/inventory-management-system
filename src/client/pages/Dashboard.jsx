import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { getDashboardStats } from "../api.js";
import { formatCurrency, formatNumber, formatDateTime, getStockStatus } from "../utils.js";

function StatCard({ label, value, sub, color = "var(--accent)", icon }) {
  return (
    <div className="card" style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{
        width: 48, height: 48, borderRadius: 12, background: `${color}18`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 22, flexShrink: 0,
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.03em" }}>{value}</div>
        <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 1 }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{sub}</div>}
      </div>
    </div>
  );
}

const COLORS = ["#0066cc", "#28a745", "#ffc107", "#dc3545", "#17a2b8", "#6c757d"];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then((r) => setData(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 300, color: "var(--text-muted)" }}>
      Loading dashboard…
    </div>
  );

  const { stats, recent_transactions, low_stock_items, category_breakdown } = data || {};

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Dashboard</div>
          <div className="page-subtitle">Inventory overview and statistics</div>
        </div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
          {new Date().toLocaleDateString("en-PH", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard icon="◈" label="Total Products" value={formatNumber(stats?.total_products)} color="var(--accent)" />
        <StatCard icon="⚠" label="Low Stock Items" value={formatNumber(stats?.low_stock_count)} color="var(--warning)" sub="Needs attention" />
        <StatCard icon="₱" label="Inventory Value" value={formatCurrency(stats?.total_inventory_value)} color="var(--success)" />
        <StatCard icon="◧" label="Categories" value={formatNumber(stats?.total_categories)} color="var(--text-secondary)" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Category Chart */}
        <div className="card">
          <div style={{ fontWeight: 600, marginBottom: 20, fontSize: 14 }}>Stock by Category</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={category_breakdown} barSize={28}>
              <XAxis dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                cursor={{ fill: "var(--border)" }}
              />
              <Bar dataKey="total_qty" name="Total Qty" radius={[4, 4, 0, 0]}>
                {(category_breakdown || []).map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Low Stock Alert */}
        <div className="card">
          <div style={{ fontWeight: 600, marginBottom: 16, fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: "var(--warning)" }}>⚠</span> Low Stock Alerts
          </div>
          {low_stock_items?.length === 0 && (
            <div style={{ color: "var(--text-muted)", fontSize: 13, textAlign: "center", padding: "20px 0" }}>
              All items are well stocked ✓
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {(low_stock_items || []).map((p) => {
              const { label, type } = getStockStatus(p.quantity, p.min_stock);
              return (
                <div key={p.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", background: "var(--bg-elevated)", borderRadius: "var(--radius)", border: "1px solid var(--border)" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>{p.sku}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{p.quantity} <span style={{ fontWeight: 400, fontSize: 11, color: "var(--text-muted)" }}>{p.unit}</span></div>
                    <span className={`badge badge-${type}`} style={{ fontSize: 10 }}>{label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ fontWeight: 600, marginBottom: 16, fontSize: 14 }}>Recent Transactions</div>
        {recent_transactions?.length === 0 ? (
          <div className="empty-state"><div className="icon">📝</div><p>No transactions yet</p></div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Type</th>
                  <th>Qty</th>
                  <th>Note</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {(recent_transactions || []).map((t) => (
                  <tr key={t.id}>
                    <td style={{ color: "var(--text-primary)", fontWeight: 500 }}>{t.product_name}</td>
                    <td><span style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{t.sku}</span></td>
                    <td>
                      <span className={`badge ${t.type === "in" ? "badge-success" : t.type === "out" ? "badge-danger" : "badge-warning"}`}>
                        {t.type === "in" ? "IN" : t.type === "out" ? "OUT" : "ADJ"}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{t.type === "out" ? "-" : "+"}{Math.abs(t.quantity)}</td>
                    <td style={{ color: "var(--text-muted)" }}>{t.note || "—"}</td>
                    <td style={{ fontSize: 12 }}>{formatDateTime(t.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}