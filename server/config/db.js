const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DB_PATH = path.join(__dirname, "../../database/inventory.db");

let db;

function getDb() {
  if (!db) {
    db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) console.error("Database connection error:", err);
    });
    db.run("PRAGMA journal_mode = WAL");
    db.run("PRAGMA foreign_keys = ON");
  }
  return db;
}

function initializeDb() {
  const database = getDb();

  database.serialize(() => {
    database.exec(`
      CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        description TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS suppliers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        contact_person TEXT,
        email TEXT,
        phone TEXT,
        address TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        sku TEXT UNIQUE NOT NULL,
        description TEXT,
        category_id INTEGER,
        supplier_id INTEGER,
        quantity INTEGER DEFAULT 0,
        min_stock INTEGER DEFAULT 10,
        unit_price REAL DEFAULT 0,
        unit TEXT DEFAULT 'pcs',
        status TEXT DEFAULT 'active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES categories(id),
        FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
      );

      CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER NOT NULL,
        type TEXT NOT NULL CHECK(type IN ('in', 'out', 'adjustment')),
        quantity INTEGER NOT NULL,
        note TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES products(id)
      );
    `, (err) => {
      if (err) {
        console.error("Database initialization error:", err);
        return;
      }

      // Seed data if empty
      database.get("SELECT COUNT(*) as c FROM categories", (err, row) => {
        if (err || !row || row.c > 0) return;

        const categories = [
          ["Electronics", "Electronic components and devices"],
          ["Office Supplies", "General office materials"],
          ["Furniture", "Office and facility furniture"],
          ["Raw Materials", "Manufacturing raw materials"]
        ];

        const suppliers = [
          ["TechCorp Inc.", "John Dela Cruz", "john@techcorp.com", "09171234567"],
          ["OfficeWorld PH", "Maria Santos", "maria@officeworld.ph", "09281234567"],
          ["FurniPro Manila", "Carlos Reyes", "carlos@furnipro.com", "09391234567"]
        ];

        const products = [
          ["Laptop - Dell XPS 13", "ELEC-001", "14-inch ultrabook laptop", 1, 1, 15, 5, 68000, "unit"],
          ["Mechanical Keyboard", "ELEC-002", "USB-C mechanical keyboard", 1, 1, 42, 10, 3500, "unit"],
          ["A4 Bond Paper (ream)", "OFF-001", "80gsm bond paper", 2, 2, 200, 50, 250, "ream"],
          ["Ballpen (box)", "OFF-002", "Blue ballpen, 12pcs/box", 2, 2, 80, 20, 120, "box"],
          ["Office Chair - Ergonomic", "FURN-001", "Lumbar support office chair", 3, 3, 8, 3, 12500, "unit"],
          ["Standing Desk", "FURN-002", "Height-adjustable desk", 3, 3, 3, 2, 25000, "unit"]
        ];

        categories.forEach(cat => {
          database.run("INSERT INTO categories (name, description) VALUES (?, ?)", cat);
        });

        suppliers.forEach(sup => {
          database.run("INSERT INTO suppliers (name, contact_person, email, phone) VALUES (?, ?, ?, ?)", sup);
        });

        products.forEach(prod => {
          database.run(`
            INSERT INTO products (name, sku, description, category_id, supplier_id, quantity, min_stock, unit_price, unit)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
          `, prod);
        });

        console.log("✅ Database initialized with sample data");
      });
    });
  });

  console.log("✅ Database connected");
}

module.exports = { getDb, initializeDb };