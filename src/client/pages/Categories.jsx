import { useState, useEffect } from "react";
import { getCategories, createCategory, updateCategory, deleteCategory } from "../api.js";
import { useToast } from "../useToast.js";

function CategoryModal({ category, onSave, onClose }) {
  const toast = useToast();
  const isEdit = !!category?.id;
  const [form, setForm] = useState({ name: category?.name || "", description: category?.description || "" });
  const [saving, setSaving] = useState(false);

  async function handleSubmit() {
    if (!form.name.trim()) return toast("Category name is required", "error");
    setSaving(true);
    try {
      if (isEdit) await updateCategory(category.id, form);
      else await createCategory(form);
      toast(isEdit ? "Category updated" : "Category created");
      onSave();
    } catch (e) {
      toast(e.message, "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 400 }}>
        <div className="modal-title">{isEdit ? "Edit Category" : "New Category"}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="form-field">
            <label className="label">Name *</label>
            <input className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Electronics" autoFocus />
          </div>
          <div className="form-field">
            <label className="label">Description</label>
            <textarea className="input" rows={2} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Optional…" style={{ resize: "vertical" }} />
          </div>
        </div>
        <div className="form-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Update" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}

const COLORS = ["#0066cc", "#28a745", "#ffc107", "#dc3545", "#17a2b8", "#6c757d"];

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const toast = useToast();

  const load = () => getCategories().then((r) => setCategories(r.data)).catch(console.error).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  async function handleDelete(cat) {
    if (!confirm(`Delete "${cat.name}"? Products in this category will be unlinked.`)) return;
    try {
      await deleteCategory(cat.id);
      toast("Category deleted");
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
          <div className="page-title">Categories</div>
          <div className="page-subtitle">Organize products by category</div>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ type: "add" })}>Add Category</button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: 60, color: "var(--text-muted)" }}>Loading…</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {categories.map((cat, i) => (
            <div key={cat.id} className="card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 3,
                background: COLORS[i % COLORS.length],
              }} />
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginTop: 8 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "var(--radius)", display: "flex", alignItems: "center", justifyContent: "center",
                  background: `${COLORS[i % COLORS.length]}18`, color: COLORS[i % COLORS.length], fontSize: 18, fontWeight: 700,
                }}>
                  {cat.name[0].toUpperCase()}
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => setModal({ type: "edit", data: cat })}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cat)}>Delete</button>
                </div>
              </div>
              <div style={{ marginTop: 12 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{cat.name}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{cat.description || "No description"}</div>
              </div>
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="badge badge-accent">{cat.product_count} product{cat.product_count !== 1 ? "s" : ""}</span>
              </div>
            </div>
          ))}
          {categories.length === 0 && (
            <div className="card" style={{ gridColumn: "1/-1" }}>
              <div className="empty-state"><div className="icon">📦</div><p>No categories yet. Add one to get started.</p></div>
            </div>
          )}
        </div>
      )}

      {modal?.type === "add" && <CategoryModal onSave={refresh} onClose={close} />}
      {modal?.type === "edit" && <CategoryModal category={modal.data} onSave={refresh} onClose={close} />}
    </div>
  );
}