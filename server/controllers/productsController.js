const { getDb } = require("../config/db");

const productsController = {
  getAll(req, res) {
    try {
      const db = getDb();
      const { search, category, status, low_stock } = req.query;

      let query = `
        SELECT p.*, c.name as category_name, s.name as supplier_name
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN suppliers s ON p.supplier_id = s.id
        WHERE 1=1
      `;
      const params = [];

      if (search) {
        query += " AND (p.name LIKE ? OR p.sku LIKE ?)";
        params.push(`%${search}%`, `%${search}%`);
      }
      if (category) {
        query += " AND p.category_id = ?";
        params.push(category);
      }
      if (status) {
        query += " AND p.status = ?";
        params.push(status);
      }
      if (low_stock === "true") {
        query += " AND p.quantity <= p.min_stock";
      }

      query += " ORDER BY p.created_at DESC";

      db.all(query, params, (err, products) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        res.json({ success: true, data: products });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getOne(req, res) {
    try {
      const db = getDb();
      db.get(`
        SELECT p.*, c.name as category_name, s.name as supplier_name
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN suppliers s ON p.supplier_id = s.id
        WHERE p.id = ?
      `, [req.params.id], (err, product) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        if (!product) return res.status(404).json({ success: false, message: "Product not found" });
        res.json({ success: true, data: product });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  create(req, res) {
    try {
      const db = getDb();
      const { name, sku, description, category_id, supplier_id, quantity, min_stock, unit_price, unit } = req.body;

      if (!name || !sku) {
        return res.status(400).json({ success: false, message: "Name and SKU are required" });
      }

      db.run(`
        INSERT INTO products (name, sku, description, category_id, supplier_id, quantity, min_stock, unit_price, unit)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [name, sku, description, category_id, supplier_id, quantity || 0, min_stock || 10, unit_price || 0, unit || "pcs"], function(err) {
        if (err) {
          if (err.message.includes("UNIQUE")) {
            return res.status(400).json({ success: false, message: "SKU already exists" });
          }
          return res.status(500).json({ success: false, message: err.message });
        }

        const productId = this.lastID;

        if (quantity && quantity > 0) {
          db.run(`INSERT INTO transactions (product_id, type, quantity, note) VALUES (?, 'in', ?, 'Initial stock')`,
            [productId, quantity]);
        }

        res.status(201).json({ success: true, message: "Product created", id: productId });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update(req, res) {
    try {
      const db = getDb();
      const { name, sku, description, category_id, supplier_id, min_stock, unit_price, unit, status } = req.body;

      db.run(`
        UPDATE products SET name=?, sku=?, description=?, category_id=?, supplier_id=?,
        min_stock=?, unit_price=?, unit=?, status=?, updated_at=CURRENT_TIMESTAMP
        WHERE id=?
      `, [name, sku, description, category_id, supplier_id, min_stock, unit_price, unit, status, req.params.id], function(err) {
        if (err) return res.status(500).json({ success: false, message: err.message });
        if (this.changes === 0) return res.status(404).json({ success: false, message: "Product not found" });
        res.json({ success: true, message: "Product updated" });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete(req, res) {
    try {
      const db = getDb();
      db.run("DELETE FROM products WHERE id = ?", [req.params.id], function(err) {
        if (err) return res.status(500).json({ success: false, message: err.message });
        if (this.changes === 0) return res.status(404).json({ success: false, message: "Product not found" });
        res.json({ success: true, message: "Product deleted" });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  adjustStock(req, res) {
    try {
      const db = getDb();
      const { type, quantity, note } = req.body;
      const productId = req.params.id;

      if (!["in", "out", "adjustment"].includes(type)) {
        return res.status(400).json({ success: false, message: "Invalid transaction type" });
      }

      db.get("SELECT * FROM products WHERE id = ?", [productId], (err, product) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        if (!product) return res.status(404).json({ success: false, message: "Product not found" });

        let newQty;
        if (type === "in") newQty = product.quantity + Math.abs(quantity);
        else if (type === "out") newQty = Math.max(0, product.quantity - Math.abs(quantity));
        else newQty = quantity;

        db.serialize(() => {
          db.run("UPDATE products SET quantity=?, updated_at=CURRENT_TIMESTAMP WHERE id=?", [newQty, productId]);
          db.run("INSERT INTO transactions (product_id, type, quantity, note) VALUES (?, ?, ?, ?)", 
            [productId, type, quantity, note], (err) => {
              if (err) return res.status(500).json({ success: false, message: err.message });
              res.json({ success: true, message: "Stock adjusted", new_quantity: newQty });
            });
        });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};

module.exports = productsController;
