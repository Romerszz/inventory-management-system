import { useState } from "react";
import { useAuth } from "../useAuth.js";
import { useToast } from "../useToast.js";

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      toast("Please fill in all fields", "error");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const result = login(form.username, form.password);
      if (!result.success) {
        toast(result.message, "error");
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--bg)",
      padding: "20px"
    }}>
      <div style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "40px",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "var(--shadow-md)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{
            width: "60px",
            height: "60px",
            borderRadius: "var(--radius)",
            background: "var(--primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "28px",
            fontWeight: "700",
            color: "#fff",
            margin: "0 auto 16px"
          }}>IS</div>
          <h1 style={{
            fontSize: "24px",
            fontWeight: "600",
            margin: "0 0 8px",
            color: "var(--text-primary)"
          }}>InvTrack</h1>
          <p style={{
            fontSize: "14px",
            color: "var(--text-muted)",
            margin: 0
          }}>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="label">Username</label>
            <input
              className="input"
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              placeholder="Enter username"
              autoFocus
            />
          </div>
          <div className="form-field">
            <label className="label">Password</label>
            <input
              className="input"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter password"
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: "100%", marginTop: "8px" }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div style={{
          marginTop: "24px",
          paddingTop: "24px",
          borderTop: "1px solid var(--border)",
          textAlign: "center"
        }}>
          <p style={{
            fontSize: "12px",
            color: "var(--text-muted)",
            marginBottom: "12px"
          }}>Demo Account</p>
          <div style={{
            padding: "12px",
            background: "var(--gray-50)",
            borderRadius: "var(--radius)",
            fontSize: "13px",
            textAlign: "left"
          }}>
            <div style={{ marginBottom: "4px" }}>
              <strong>Username:</strong> admin
            </div>
            <div>
              <strong>Password:</strong> admin123
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
