import { useState, useEffect, useCallback, useMemo } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct, adjustStock, getCategories, getSuppliers } from "../api.js";
import { formatCurrency, formatNumber, getStockStatus, debounce } from "../utils.js";
import { useToast } from "../useToast.js";

// ── Product Form Modal ──────────────────────────────────────────
function ProductModal({ product, categories, suppliers, onSave, onClose }) {
  const toast = useToast();
  const isEdit = !!product?.id;
  const empty = { name: "", sku: "", description: "", category_id: "", supplier_id: "", quantity: 0, min_stock: 10, unit_price: 0, unit: "pcs", status: "active" };
  const [form, setForm] = useState(isEdit ? { ...product } : empty);
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function handleSubmit() {
    if (!form.name || !form.sku) return toast("Name and SKU are required", "error");
    setSaving(true);
    try {
      if (isEdit) await updateProduct(product.id, form);
      else await createProduct(form);
      toast(isEdit ? "Product updated" : "Product created");
      onSave();
    } catch (e) {
      toast(e.message, "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 600 }}>
        <div className="modal-title">{isEdit ? "Edit Product" : "Add New Product"}</div>
        <div className="form-grid">
          <div className="form-field full">
            <label className="label">Product Name *</label>
            <input className="input" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Dell XPS Laptop" />
          </div>
          <div className="form-field">
            <label className="label">SKU *</label>
            <input className="input" value={form.sku} onChange={(e) => set("sku", e.target.value.toUpperCase())} placeholder="e.g. ELEC-001" style={{ fontFamily: "var(--font-mono)" }} />
          </div>
          <div className="form-field">
            <label className="label">Unit</label>
            <input className="input" value={form.unit} onChange={(e) => set("unit", e.target.value)} placeholder="pcs / box / ream" />
          </div>
          <div className="form-field">
            <label className="label">Category</label>
            <select className="input" value={form.category_id} onChange={(e) => set("category_id", e.target.value)}>
              <option value="">— Select Category —</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-field">
            <label className="label">Supplier</label>
            <select className="input" value={form.supplier_id} onChange={(e) => set("supplier_id", e.target.value)}>
              <option value="">— Select Supplier —</option>
              {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div className="form-field">
            <label className="label">Quantity</label>
            <input className="input" type="number" min="0" value={form.quantity} onChange={(e) => set("quantity", e.target.value)} />
          </div>
          <div className="form-field">
            <label className="label">Min Stock (Alert At)</label>
            <input className="input" type="number" min="0" value={form.min_stock} onChange={(e) => set("min_stock", e.target.value)} />
          </div>
          <div className="form-field">
            <label className="label">Unit Price (₱)</label>
            <input className="input" type="number" min="0" step="0.01" value={form.unit_price} onChange={(e) => set("unit_price", e.target.value)} />
          </div>
          <div className="form-field">
            <label className="label">Status</label>
            <select className="input" value={form.status} onChange={(e) => set("status", e.target.value)}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="discontinued">Discontinued</option>
            </select>
          </div>
          <div className="form-field full">
            <label className="label">Description</label>
            <textarea className="input" rows={2} value={form.description || ""} onChange={(e) => set("description", e.target.value)} placeholder="Optional description…" style={{ resize: "vertical" }} />
          </div>
        </div>
        <div className="form-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Update Product" : "Add Product"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Stock Adjustment Modal ──────────────────────────────────────
function StockModal({ product, onSave, onClose }) {
  const toast = useToast();
  const [form, setForm] = useState({ type: "in", quantity: 1, note: "" });
  const [saving, setSaving] = useState(false);

  async function handleSubmit() {
    if (!form.quantity || form.quantity < 1) return toast("Quantity must be at least 1", "error");
    setSaving(true);
    try {
      await adjustStock(product.id, form);
      toast(`Stock ${form.type === "in" ? "added" : form.type === "out" ? "removed" : "adjusted"} successfully`);
      onSave();
    } catch (e) {
      toast(e.message, "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 420 }}>
        <div className="modal-title">Adjust Stock</div>
        <div style={{ padding: "14px", background: "var(--bg-elevated)", borderRadius: "var(--radius)", marginBottom: 18, border: "1px solid var(--border)" }}>
          <div style={{ fontWeight: 600 }}>{product.name}</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>{product.sku}</div>
          <div style={{ marginTop: 8, fontSize: 13 }}>
            Current Stock: <strong>{product.quantity} {product.unit}</strong>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="form-field">
            <label className="label">Transaction Type</label>
            <div style={{ display: "flex", gap: 8 }}>
              {[["in", "↑ Stock In", "success"], ["out", "↓ Stock Out", "danger"], ["adjustment", "≈ Adjust", "warning"]].map(([v, l, c]) => (
                <button key={v} onClick={() => setForm((f) => ({ ...f, type: v }))}
                  style={{
                    flex: 1, padding: "9px 0", borderRadius: "var(--radius)", border: `1px solid`,
                    fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "var(--transition)",
                    borderColor: form.type === v ? `var(--${c})` : "var(--border)",
                    background: form.type === v ? `var(--${c}-dim)` : "transparent",
                    color: form.type === v ? `var(--${c})` : "var(--text-secondary)",
                  }}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="form-field">
            <label className="label">Quantity</label>
            <input className="input" type="number" min="1" value={form.quantity}
              onChange={(e) => setForm((f) => ({ ...f, quantity: Number(e.target.value) }))} />
          </div>
          <div className="form-field">
            <label className="label">Note (Optional)</label>
            <input className="input" value={form.note} onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              placeholder="e.g. Monthly restock, damaged goods…" />
          </div>
        </div>
        <div className="form-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
            {saving ? "Saving…" : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Confirm Delete Modal ────────────────────────────────────────
function DeleteModal({ product, onConfirm, onClose }) {
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  async function handleDelete() {
    setLoading(true);
    try {
      await deleteProduct(product.id);
      toast("Product deleted");
      onConfirm();
    } catch (e) {
      toast(e.message, "error");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 380 }}>
        <div className="modal-title">Delete Product?</div>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 20 }}>
          Are you sure you want to delete <strong style={{ color: "var(--text-primary)" }}>{product.name}</strong>? This cannot be undone.
        </p>
        <div className="form-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger" onClick={handleDelete} disabled={loading}>
            {loading ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Products Page ──────────────────────────────────────────
export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("");
  const [filterLow, setFilterLow] = useState(false);
  const [modal, setModal] = useState(null); // null | {type, data}

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (filterCat) params.category = filterCat;
      if (filterLow) params.low_stock = "true";
      const [p, c, s] = await Promise.all([getProducts(params), getCategories(), getSuppliers()]);
      setProducts(p.data);
      setCategories(c.data);
      setSuppliers(s.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [search, filterCat, filterLow]);

  useEffect(() => { load(); }, [load]);

  const debouncedSearch = useMemo(() => debounce((v) => setSearch(v), 300), []);
  const close = () => setModal(null);
  const refresh = () => { close(); load(); };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Products</div>
          <div className="page-subtitle">{products.length} items in inventory</div>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ type: "add" })}>Add Product</button>
      </div>

      {/* Filters */}
      <div className="filters">
        <input className="input" placeholder="Search name or SKU…" onChange={(e) => debouncedSearch(e.target.value)} />
        <select className="input" value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button className={`btn ${filterLow ? "btn-primary" : "btn-ghost"}`} onClick={() => setFilterLow((v) => !v)}>
          ⚠ Low Stock Only
        </button>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: 60, textAlign: "center", color: "var(--text-muted)" }}>Loading products…</div>
        ) : products.length === 0 ? (
          <div className="empty-state"><div className="icon">📦</div><p>No products found</p></div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Supplier</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => {
                  const { label, type } = getStockStatus(p.quantity, p.min_stock);
                  return (
                    <tr key={p.id}>
                      <td><span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--accent)" }}>{p.sku}</span></td>
                      <td>
                        <div style={{ fontWeight: 500, color: "var(--text-primary)" }}>{p.name}</div>
                        {p.description && <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{p.description.slice(0, 40)}…</div>}
                      </td>
                      <td>{p.category_name || <span style={{ color: "var(--text-muted)" }}>—</span>}</td>
                      <td>{p.supplier_name || <span style={{ color: "var(--text-muted)" }}>—</span>}</td>
                      <td>
                        <div style={{ fontWeight: 600, fontSize: 15 }}>{formatNumber(p.quantity)} <span style={{ fontSize: 11, fontWeight: 400, color: "var(--text-muted)" }}>{p.unit}</span></div>
                        <span className={`badge badge-${type}`} style={{ fontSize: 10, marginTop: 4 }}>{label}</span>
                      </td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>{formatCurrency(p.unit_price)}</td>
                      <td>
                        <span className={`badge ${p.status === "active" ? "badge-success" : p.status === "inactive" ? "badge-muted" : "badge-danger"}`}>
                          {p.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => setModal({ type: "stock", data: p })} title="Adjust Stock">Stock</button>
                          <button className="btn btn-ghost btn-sm" onClick={() => setModal({ type: "edit", data: p })} title="Edit">Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => setModal({ type: "delete", data: p })} title="Delete">Delete</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal?.type === "add" && <ProductModal categories={categories} suppliers={suppliers} onSave={refresh} onClose={close} />}
      {modal?.type === "edit" && <ProductModal product={modal.data} categories={categories} suppliers={suppliers} onSave={refresh} onClose={close} />}
      {modal?.type === "stock" && <StockModal product={modal.data} onSave={refresh} onClose={close} />}
      {modal?.type === "delete" && <DeleteModal product={modal.data} onConfirm={refresh} onClose={close} />}
    </div>
  );
}