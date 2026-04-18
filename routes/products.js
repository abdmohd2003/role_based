const express = require("express");
const router = express.Router();

const productsController = require("../controllers/products");
const protect = require("../middlewares/jwtHandler");
const authorize = require("../middlewares/roleHandler");

router.get("/", productsController.getProducts);
router.get("/:id", productsController.getProductById);
router.post("/", protect, authorize("admin"), productsController.createProduct);
router.put("/:id", protect, authorize("admin"), productsController.updateProductById);
router.delete("/:id", protect, authorize("admin"), productsController.deleteProductById);

module.exports = router;