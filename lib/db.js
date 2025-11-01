import postgres from "postgres";

const sql = postgres(process.env.POSTGRES_URL);

/**
 * Get all products from the database
 * @returns {Promise<Array>}
 */
export async function getProducts() {
  try {
    const rows = await sql`
      SELECT * FROM products
      ORDER BY created_at DESC
    `;
    return rows;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

/**
 * Get a single product by slug
 * @param {string} slug
 * @returns {Promise<Object|null>}
 */
export async function getProductBySlug(slug) {
  try {
    const rows = await sql`
      SELECT * FROM products
      WHERE slug = ${slug}
      LIMIT 1
    `;
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error(`Error fetching product with slug "${slug}":`, error);
    return null;
  }
}

/**
 * Get featured products
 * @returns {Promise<Array>}
 */
export async function getFeaturedProducts() {
  try {
    const rows = await sql`
      SELECT * FROM products
      WHERE featured = true
      ORDER BY created_at DESC
    `;
    return rows;
  } catch (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
}

/**
 * Get distinct categories from products
 * @returns {Promise<Array<string>>}
 */
export async function getCategories() {
  try {
    const rows = await sql`
      SELECT DISTINCT category FROM products
      WHERE category IS NOT NULL AND category != ''
      ORDER BY category ASC
    `;
    return rows.map((row) => row.category);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

/**
 * Create a new product
 * @param {Object} data - Product data
 * @returns {Promise<Object|null>}
 */
export async function createProduct(data) {
  try {
    const { slug, name, price, images, description, category, featured } = data;

    const imagesArray = Array.isArray(images) ? images : (images ? [images] : []);

    const rows = await sql`
      INSERT INTO products (slug, name, price, images, description, category, featured, updated_at)
      VALUES (
        ${slug},
        ${name},
        ${price},
        ${imagesArray},
        ${description || ''},
        ${category || ''},
        ${featured || false},
        CURRENT_TIMESTAMP
      )
      RETURNING *
    `;
    
    return rows[0];
  } catch (error) {
    console.error("Error creating product:", error);
    throw error;
  }
}

/**
 * Update an existing product
 * @param {number} id - Product ID
 * @param {Object} data - Product data to update
 * @returns {Promise<Object|null>}
 */
export async function updateProduct(id, data) {
  try {
    const { slug, name, price, images, description, category, featured } = data;

    const imagesArray = Array.isArray(images) ? images : (images ? [images] : []);

    const rows = await sql`
      UPDATE products
      SET
        slug = ${slug},
        name = ${name},
        price = ${price},
        images = ${imagesArray},
        description = ${description || ''},
        category = ${category || ''},
        featured = ${featured || false},
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING *
    `;
    
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error(`Error updating product with id ${id}:`, error);
    throw error;
  }
}

/**
 * Delete a product
 * @param {number} id - Product ID
 * @returns {Promise<boolean>}
 */
export async function deleteProduct(id) {
  try {
    await sql`
      DELETE FROM products
      WHERE id = ${id}
    `;
    return true;
  } catch (error) {
    console.error(`Error deleting product with id ${id}:`, error);
    throw error;
  }
}
