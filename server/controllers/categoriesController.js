const { getDb } = require("../config/db");

const categoriesController = {
  getAll(req, res) {
    try {
      const db = getDb();
      db.all(`
        SELECT c.*, COUNT(p.id) as product_count
        FROM categories c
        LEFT JOIN products p ON p.category_id = c.id
        GROUP BY c.id
        ORDER BY c.name
      `, (err, categories) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        res.json({ success: true, data: categories });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  create(req, res) {
    try {
      const db = getDb();
      const { name, description } = req.body;
      if (!name) return res.status(400).json({ success: false, message: "Name is required" });
      
      db.run("INSERT INTO categories (name, description) VALUES (?, ?)", [name, description], function(err) {
        if (err) {
          if (err.message.includes("UNIQUE")) {
            return res.status(400).json({ success: false, message: "Category already exists" });
          }
          return res.status(500).json({ success: false, message: err.message });
        }
        res.status(201).json({ success: true, message: "Category created", id: this.lastID });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update(req, res) {
    try {
      const db = getDb();
      const { name, description } = req.body;
      db.run("UPDATE categories SET name=?, description=? WHERE id=?", [name, description, req.params.id], function(err) {
        if (err) return res.status(500).json({ success: false, message: err.message });
        if (this.changes === 0) return res.status(404).json({ success: false, message: "Category not found" });
        res.json({ success: true, message: "Category updated" });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete(req, res) {
    try {
      const db = getDb();
      db.run("DELETE FROM categories WHERE id = ?", [req.params.id], function(err) {
        if (err) return res.status(500).json({ success: false, message: err.message });
        if (this.changes === 0) return res.status(404).json({ success: false, message: "Category not found" });
        res.json({ success: true, message: "Category deleted" });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};

module.exports = categoriesController;
