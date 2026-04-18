const asyncHandler = require("../middlewares/asyncHandler");
const ErrorResponse = require("../utils/errorResponse");
const productRepository = require("../repositories/products");

// GET /api/products
const getProducts = asyncHandler(async (req, res, next) => {
  const products = await productRepository.getProducts();

  res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
});

// GET /api/products/:id
const getProductById = asyncHandler(async (req, res, next) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return next(new ErrorResponse("Invalid product id", 400));
  }

  const product = await productRepository.getProductById(id);

  if (!product) {
    return next(new ErrorResponse("Product not found", 404));
  }

  res.status(200).json({
    success: true,
    data: product,
  });
});

// POST /api/products
const createProduct = asyncHandler(async (req, res, next) => {
  const { title, image, price, offerPrice } = req.body;

  if (!title || !image || price == null || offerPrice == null) {
    return next(new ErrorResponse("All product fields are required", 400));
  }

  const product = await productRepository.createProduct(
    title,
    image,
    price,
    offerPrice
  );

  res.status(201).json({
    success: true,
    data: product,
  });
});

// PUT /api/products/:id
const updateProductById = asyncHandler(async (req, res, next) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return next(new ErrorResponse("Invalid product id", 400));
  }

  const { title, image, price, offerPrice } = req.body;

  const exists = await productRepository.checkProductExists(id);

  if (!exists) {
    return next(new ErrorResponse("Product not found", 404));
  }

  const updatedProduct = await productRepository.updateProduct(
    title,
    image,
    price,
    offerPrice,
    id
  );

  res.status(200).json({
    success: true,
    data: updatedProduct,
  });
});

// DELETE /api/products/:id
const deleteProductById = asyncHandler(async (req, res, next) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return next(new ErrorResponse("Invalid product id", 400));
  }

  const exists = await productRepository.checkProductExists(id);

  if (!exists) {
    return next(new ErrorResponse("Product not found", 404));
  }

  const deletedProduct = await productRepository.deleteProduct(id);

  res.status(200).json({
    success: true,
    message: "Product deleted successfully",
    data: deletedProduct,
  });
});

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProductById,
  deleteProductById,
};