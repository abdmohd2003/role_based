const pool = require("../config/db");
const productQueries = require("../queries/products");

const getProducts = () => {
  return new Promise((resolve, reject) => {
    pool.query(productQueries.getProducts, (error, results) => {
      if (error) reject(error);
      else resolve(results.rows);
    });
  });
};

const getProductById = (id) => {
  return new Promise((resolve, reject) => {
    pool.query(productQueries.getProductById, [id], (error, results) => {
      if (error) reject(error);
      else resolve(results.rows[0]);
    });
  });
};

const createProduct = (title, image, price, offerPrice) => {
  return new Promise((resolve, reject) => {
    pool.query(
      productQueries.createProduct,
      [title, image, price, offerPrice],
      (error, results) => {
        if (error) reject(error);
        else resolve(results.rows[0]);
      }
    );
  });
};

const updateProduct = (title, image, price, offerPrice, id) => {
  return new Promise((resolve, reject) => {
    pool.query(
      productQueries.updateProduct,
      [title, image, price, offerPrice, id],
      (error, results) => {
        if (error) reject(error);
        else resolve(results.rows[0]);
      }
    );
  });
};

const deleteProduct = (id) => {
  return new Promise((resolve, reject) => {
    pool.query(productQueries.deleteProduct, [id], (error, results) => {
      if (error) reject(error);
      else resolve(results.rows[0]);
    });
  });
};

const checkProductExists = (id) => {
  return new Promise((resolve, reject) => {
    pool.query(productQueries.getProductById, [id], (error, results) => {
      if (error) reject(error);
      else resolve(results.rows.length > 0);
    });
  });
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  checkProductExists,
  updateProduct,
  deleteProduct,
};