const { getDb } = require("../config/db");

const suppliersController = {
  getAll(req, res) {
    try {
      const db = getDb();
      db.all(`
        SELECT s.*, COUNT(p.id) as product_count
        FROM suppliers s
        LEFT JOIN products p ON p.supplier_id = s.id
        GROUP BY s.id
        ORDER BY s.name
      `, (err, suppliers) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        res.json({ success: true, data: suppliers });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  create(req, res) {
    try {
      const db = getDb();
      const { name, contact_person, email, phone, address } = req.body;
      if (!name) return res.status(400).json({ success: false, message: "Name is required" });
      
      db.run(
        "INSERT INTO suppliers (name, contact_person, email, phone, address) VALUES (?, ?, ?, ?, ?)",
        [name, contact_person, email, phone, address],
        function(err) {
          if (err) return res.status(500).json({ success: false, message: err.message });
          res.status(201).json({ success: true, message: "Supplier created", id: this.lastID });
        }
      );
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update(req, res) {
    try {
      const db = getDb();
      const { name, contact_person, email, phone, address } = req.body;
      db.run(
        "UPDATE suppliers SET name=?, contact_person=?, email=?, phone=?, address=? WHERE id=?",
        [name, contact_person, email, phone, address, req.params.id],
        function(err) {
          if (err) return res.status(500).json({ success: false, message: err.message });
          if (this.changes === 0) return res.status(404).json({ success: false, message: "Supplier not found" });
          res.json({ success: true, message: "Supplier updated" });
        }
      );
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete(req, res) {
    try {
      const db = getDb();
      db.run("DELETE FROM suppliers WHERE id = ?", [req.params.id], function(err) {
        if (err) return res.status(500).json({ success: false, message: err.message });
        if (this.changes === 0) return res.status(404).json({ success: false, message: "Supplier not found" });
        res.json({ success: true, message: "Supplier deleted" });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};

module.exports = suppliersController;
