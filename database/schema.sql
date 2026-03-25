-- ============================================================
-- Inventory Management System - Database Schema
-- ============================================================

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Suppliers Table
CREATE TABLE IF NOT EXISTS suppliers (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  name           TEXT NOT NULL,
  contact_person TEXT,
  email          TEXT,
  phone          TEXT,
  address        TEXT,
  created_at     DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  sku         TEXT UNIQUE NOT NULL,
  description TEXT,
  category_id INTEGER,
  supplier_id INTEGER,
  quantity    INTEGER DEFAULT 0,
  min_stock   INTEGER DEFAULT 10,
  unit_price  REAL DEFAULT 0,
  unit        TEXT DEFAULT 'pcs',
  status      TEXT DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'discontinued')),
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL
);

-- Transactions Table (Stock In/Out/Adjustment log)
CREATE TABLE IF NOT EXISTS transactions (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  type       TEXT NOT NULL CHECK(type IN ('in', 'out', 'adjustment')),
  quantity   INTEGER NOT NULL,
  note       TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- ============================================================
-- Indexes
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_products_sku       ON products(sku);
CREATE INDEX IF NOT EXISTS idx_products_category  ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_status    ON products(status);
CREATE INDEX IF NOT EXISTS idx_transactions_prod  ON transactions(product_id);
CREATE INDEX IF NOT EXISTS idx_transactions_type  ON transactions(type);

-- ============================================================
-- Sample Seed Data
-- ============================================================
INSERT OR IGNORE INTO categories (name, description) VALUES
  ('Electronics', 'Electronic components and devices'),
  ('Office Supplies', 'General office materials and consumables'),
  ('Furniture', 'Office and facility furniture'),
  ('Raw Materials', 'Manufacturing raw materials');

INSERT OR IGNORE INTO suppliers (name, contact_person, email, phone) VALUES
  ('TechCorp Inc.', 'John Dela Cruz', 'john@techcorp.com', '09171234567'),
  ('OfficeWorld PH', 'Maria Santos', 'maria@officeworld.ph', '09281234567'),
  ('FurniPro Manila', 'Carlos Reyes', 'carlos@furnipro.com', '09391234567');