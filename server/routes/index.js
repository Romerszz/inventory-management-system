const express = require("express");
const categoriesRouter = express.Router();
const suppliersRouter = express.Router();
const dashboardRouter = express.Router();

const categoriesController = require("../controllers/categoriesController");
const suppliersController = require("../controllers/suppliersController");
const dashboardController = require("../controllers/dashboardController");

// Categories routes
categoriesRouter.get("/", categoriesController.getAll);
categoriesRouter.post("/", categoriesController.create);
categoriesRouter.put("/:id", categoriesController.update);
categoriesRouter.delete("/:id", categoriesController.delete);

// Suppliers routes
suppliersRouter.get("/", suppliersController.getAll);
suppliersRouter.post("/", suppliersController.create);
suppliersRouter.put("/:id", suppliersController.update);
suppliersRouter.delete("/:id", suppliersController.delete);

// Dashboard routes
dashboardRouter.get("/stats", dashboardController.getStats);
dashboardRouter.get("/transactions", dashboardController.getTransactions);

module.exports = { categoriesRouter, suppliersRouter, dashboardRouter };