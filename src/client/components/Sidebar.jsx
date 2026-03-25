import { NavLink } from "react-router-dom";
import { useAuth } from "../useAuth.js";

const NAV = [
  { to: "/", icon: "📊", label: "Dashboard" },
  { to: "/products", icon: "📦", label: "Products" },
  { to: "/categories", icon: "🏷️", label: "Categories" },
  { to: "/suppliers", icon: "🏢", label: "Suppliers" },
  { to: "/transactions", icon: "📝", label: "Transactions" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside style={{
      width: 240,
      minHeight: "100vh",
      background: "var(--bg-surface)",
      borderRight: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      position: "fixed",
      top: 0,
      left: 0,
      bottom: 0,
      zIndex: 50,
    }}>
      <div style={{
        padding: "20px",
        borderBottom: "1px solid var(--border)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: "var(--radius)",
            background: "var(--primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 700,
            color: "#fff",
          }}>IS</div>
          <div>
            <div style={{
              fontWeight: 600,
              fontSize: 16,
              color: "var(--text-primary)"
            }}>InvTrack</div>
            <div style={{
              fontSize: 12,
              color: "var(--text-muted)"
            }}>Management</div>
          </div>
        </div>
      </div>

      <div style={{
        padding: "16px 20px",
        borderBottom: "1px solid var(--border)",
        background: "var(--gray-50)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: "var(--radius)",
            background: "var(--primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 600,
            color: "#fff",
          }}>{user?.name?.[0] || "A"}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontWeight: 600,
              fontSize: 14,
              color: "var(--text-primary)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            }}>
              {user?.name || "Administrator"}
            </div>
            <div style={{
              fontSize: 12,
              color: "var(--text-muted)"
            }}>
              {user?.role || "Admin"}
            </div>
          </div>
        </div>
      </div>

      <nav style={{ padding: "16px 12px", flex: 1, overflowY: "auto" }}>
        {NAV.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 12px",
              borderRadius: "var(--radius)",
              marginBottom: 4,
              color: isActive ? "var(--primary)" : "var(--text-secondary)",
              background: isActive ? "rgba(0, 102, 204, 0.1)" : "transparent",
              fontWeight: isActive ? 600 : 400,
              fontSize: 14,
              transition: "var(--transition)",
              textDecoration: "none",
            })}
          >
            <span style={{ fontSize: 18, width: 20, textAlign: "center" }}>{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: "16px 20px", borderTop: "1px solid var(--border)" }}>
        <button
          onClick={logout}
          className="btn btn-outline"
          style={{ width: "100%", justifyContent: "center" }}
        >
          Sign Out
        </button>
        <div style={{
          fontSize: 11,
          color: "var(--text-muted)",
          textAlign: "center",
          marginTop: 12
        }}>v1.0.0</div>
      </div>
    </aside>
  );
}