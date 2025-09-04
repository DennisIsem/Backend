const express = require('express');
const router = express.Router();

const productController = require('../controllers/productController');
const categoryController = require('../controllers/categoryController');

// Productos
router.post('/products', productController.createProduct);
router.get('/products', productController.getProducts);

// Tarea: conteo y suma
router.get('/products/count', productController.countProducts);
router.get('/products/sum',   productController.sumProducts);

// Categorías (relación 1->N con products)
router.post('/categories', categoryController.createCategory);
router.get('/categories-with-products', categoryController.getCategoriesWithProducts);

module.exports = router;
