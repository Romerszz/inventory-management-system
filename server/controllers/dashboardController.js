const { getDb } = require("../config/db");

const dashboardController = {
  getStats(req, res) {
    try {
      const db = getDb();

      db.get("SELECT COUNT(*) as count FROM products WHERE status='active'", (err, totalProducts) => {
        if (err) return res.status(500).json({ success: false, message: err.message });

        db.get("SELECT COUNT(*) as count FROM products WHERE quantity <= min_stock AND status='active'", (err, lowStock) => {
          if (err) return res.status(500).json({ success: false, message: err.message });

          db.get("SELECT SUM(quantity * unit_price) as value FROM products WHERE status='active'", (err, totalValue) => {
            if (err) return res.status(500).json({ success: false, message: err.message });

            db.get("SELECT COUNT(*) as count FROM categories", (err, categories) => {
              if (err) return res.status(500).json({ success: false, message: err.message });

              db.all(`
                SELECT t.*, p.name as product_name, p.sku
                FROM transactions t
                JOIN products p ON t.product_id = p.id
                ORDER BY t.created_at DESC
                LIMIT 10
              `, (err, recentTransactions) => {
                if (err) return res.status(500).json({ success: false, message: err.message });

                db.all(`
                  SELECT p.*, c.name as category_name
                  FROM products p
                  LEFT JOIN categories c ON p.category_id = c.id
                  WHERE p.quantity <= p.min_stock AND p.status = 'active'
                  ORDER BY (p.quantity * 1.0 / p.min_stock) ASC
                  LIMIT 5
                `, (err, lowStockItems) => {
                  if (err) return res.status(500).json({ success: false, message: err.message });

                  db.all(`
                    SELECT c.name, COUNT(p.id) as product_count, SUM(p.quantity) as total_qty
                    FROM categories c
                    LEFT JOIN products p ON p.category_id = c.id
                    GROUP BY c.id
                  `, (err, categoryBreakdown) => {
                    if (err) return res.status(500).json({ success: false, message: err.message });

                    res.json({
                      success: true,
                      data: {
                        stats: {
                          total_products: totalProducts.count,
                          low_stock_count: lowStock.count,
                          total_inventory_value: totalValue.value || 0,
                          total_categories: categories.count
                        },
                        recent_transactions: recentTransactions,
                        low_stock_items: lowStockItems,
                        category_breakdown: categoryBreakdown
                      }
                    });
                  });
                });
              });
            });
          });
        });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getTransactions(req, res) {
    try {
      const db = getDb();
      db.all(`
        SELECT t.*, p.name as product_name, p.sku
        FROM transactions t
        JOIN products p ON t.product_id = p.id
        ORDER BY t.created_at DESC
        LIMIT 50
      `, (err, transactions) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        res.json({ success: true, data: transactions });
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};

module.exports = dashboardController;
