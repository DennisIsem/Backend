const db = require('../src/db');


// POST /api/categories
exports.createCategory = async (req, res) => {
    const { name } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO categories (name) VALUES ($1) RETURNING *',
            [name]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al crear la categoría' });
    }
};

// GET /api/categories-with-products
exports.getCategoriesWithProducts = async (req, res) => {
    try {
        const result = await db.query(`
      SELECT
        c.id   AS category_id,
        c.name AS category_name,
        COALESCE(
          JSON_AGG(
            JSON_BUILD_OBJECT(
              'id', p.id,
              'name', p.name,
              'description', p.description,
              'price', p.price
            )
            ORDER BY p.id
          ) FILTER (WHERE p.id IS NOT NULL),
          '[]'::json
        ) AS products
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.id
      GROUP BY c.id, c.name
      ORDER BY c.id
    `);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al obtener categorías con productos' });
    }
};
