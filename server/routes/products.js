const express = require("express");
const router = express.Router();
const productsController = require("../controllers/productsController");

// GET    /api/products          - Get all products (with optional filters)
// GET    /api/products/:id      - Get single product
// POST   /api/products          - Create product
// PUT    /api/products/:id      - Update product
// DELETE /api/products/:id      - Delete product
// POST   /api/products/:id/stock - Adjust stock (in/out/adjustment)

router.get("/", productsController.getAll);
router.get("/:id", productsController.getOne);
router.post("/", productsController.create);
router.put("/:id", productsController.update);
router.delete("/:id", productsController.delete);
router.post("/:id/stock", productsController.adjustStock);

module.exports = router;