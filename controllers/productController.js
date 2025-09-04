const db = require('../src/db');


// --- CREATE ---
// POST /api/products
exports.createProduct = async (req, res) => {
  const { name, description, price, category_id } = req.body;
  try {
    const result = await db.query(
      `INSERT INTO products (name, description, price, category_id)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, description, price, category_id || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear el producto' });
  }
};

// --- READ ---
// GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT p.id, p.name, p.description, p.price, p.category_id, c.name AS category_name
       FROM products p
       LEFT JOIN categories c ON c.id = p.category_id
       ORDER BY p.id`
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener los productos' });
  }
};

// --- TAREA ---
// GET /api/products/count
exports.countProducts = async (req, res) => {
  try {
    const result = await db.query('SELECT COUNT(*)::int AS count FROM products');
    res.json({ count: result.rows[0].count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al contar los productos' });
  }
};

// GET /api/products/sum
exports.sumProducts = async (req, res) => {
  try {
    const result = await db.query('SELECT COALESCE(SUM(price),0)::float AS total FROM products');
    res.json({ total: result.rows[0].total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al sumar los precios' });
  }
};
