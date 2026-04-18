const getProducts = `
SELECT * FROM products
ORDER BY id ASC
`;

const getProductById = `
SELECT * FROM products
WHERE id = $1
`;

const createProduct = `
INSERT INTO products (title, image, price, offerprice)
VALUES ($1, $2, $3, $4)
RETURNING *
`;

const updateProduct = `
UPDATE products
SET title = $1, image = $2, price = $3, offerprice = $4
WHERE id = $5
RETURNING *
`;

const deleteProduct = `
DELETE FROM products
WHERE id = $1
RETURNING *
`;

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};