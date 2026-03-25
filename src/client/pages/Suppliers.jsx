import { useState, useEffect } from "react";
import { getSuppliers, createSupplier, updateSupplier, deleteSupplier } from "../api.js";
import { useToast } from "../useToast.js";

function SupplierModal({ supplier, onSave, onClose }) {
  const toast = useToast();
  const isEdit = !!supplier?.id;
  const empty = { name: "", contact_person: "", email: "", phone: "", address: "" };
  const [form, setForm] = useState(isEdit ? { ...supplier } : empty);
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function handleSubmit() {
    if (!form.name.trim()) return toast("Supplier name is required", "error");
    setSaving(true);
    try {
      if (isEdit) await updateSupplier(supplier.id, form);
      else await createSupplier(form);
      toast(isEdit ? "Supplier updated" : "Supplier created");
      onSave();
    } catch (e) {
      toast(e.message, "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">{isEdit ? "Edit Supplier" : "Add Supplier"}</div>
        <div className="form-grid">
          <div className="form-field full">
            <label className="label">Company Name *</label>
            <input className="input" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. TechCorp Inc." autoFocus />
          </div>
          <div className="form-field">
            <label className="label">Contact Person</label>
            <input className="input" value={form.contact_person || ""} onChange={(e) => set("contact_person", e.target.value)} placeholder="Full name" />
          </div>
          <div className="form-field">
            <label className="label">Phone</label>
            <input className="input" value={form.phone || ""} onChange={(e) => set("phone", e.target.value)} placeholder="09XXXXXXXXX" />
          </div>
          <div className="form-field">
            <label className="label">Email</label>
            <input className="input" type="email" value={form.email || ""} onChange={(e) => set("email", e.target.value)} placeholder="contact@company.com" />
          </div>
          <div className="form-field">
            <label className="label">Address</label>
            <input className="input" value={form.address || ""} onChange={(e) => set("address", e.target.value)} placeholder="City, Province" />
          </div>
        </div>
        <div className="form-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Update" : "Add Supplier"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const toast = useToast();

  const load = () => getSuppliers().then((r) => setSuppliers(r.data)).catch(console.error).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  async function handleDelete(sup) {
    if (!confirm(`Delete "${sup.name}"?`)) return;
    try {
      await deleteSupplier(sup.id);
      toast("Supplier deleted");
      load();
    } catch (e) {
      toast(e.message, "error");
    }
  }

  const close = () => setModal(null);
  const refresh = () => { close(); load(); };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Suppliers</div>
          <div className="page-subtitle">{suppliers.length} suppliers registered</div>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ type: "add" })}>+ Add Supplier</button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: 60, color: "var(--text-muted)" }}>Loading…</div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          {suppliers.length === 0 ? (
            <div className="empty-state"><div className="icon">◉</div><p>No suppliers yet.</p></div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Contact Person</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Products</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {suppliers.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{
                            width: 32, height: 32, borderRadius: 8, background: "var(--accent-dim)",
                            color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center",
                            fontWeight: 700, fontSize: 13, flexShrink: 0,
                          }}>{s.name[0].toUpperCase()}</div>
                          <span style={{ fontWeight: 500, color: "var(--text-primary)" }}>{s.name}</span>
                        </div>
                      </td>
                      <td>{s.contact_person || <span style={{ color: "var(--text-muted)" }}>—</span>}</td>
                      <td>
                        {s.phone
                          ? <a href={`tel:${s.phone}`} style={{ color: "var(--accent)", textDecoration: "none" }}>{s.phone}</a>
                          : <span style={{ color: "var(--text-muted)" }}>—</span>}
                      </td>
                      <td>
                        {s.email
                          ? <a href={`mailto:${s.email}`} style={{ color: "var(--accent)", textDecoration: "none" }}>{s.email}</a>
                          : <span style={{ color: "var(--text-muted)" }}>—</span>}
                      </td>
                      <td>{s.address || <span style={{ color: "var(--text-muted)" }}>—</span>}</td>
                      <td><span className="badge badge-accent">{s.product_count}</span></td>
                      <td>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => setModal({ type: "edit", data: s })}>✎</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s)}>✕</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {modal?.type === "add" && <SupplierModal onSave={refresh} onClose={close} />}
      {modal?.type === "edit" && <SupplierModal supplier={modal.data} onSave={refresh} onClose={close} />}
    </div>
  );
}