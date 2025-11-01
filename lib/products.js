import { unstable_cache } from "next/cache";
import * as db from "./db";

/**
 * @typedef {Object} Product
 * @property {string} slug - URL-friendly product identifier
 * @property {string} name - Product name
 * @property {number} price - Product price
 * @property {Array<string>} images - Array of image URLs
 * @property {string} description - Product description (HTML or markdown)
 * @property {string} category - Product category
 * @property {boolean} featured - Whether product is featured
 * @property {Object} [metadata] - Additional specs/info
 */

/**
 * Fetch all products from database
 * @returns {Promise<Array<Product>>}
 */
export const getProducts = unstable_cache(
  async () => {
    try {
      const products = await db.getProducts();
      
      return products.map((item) => ({
        id: item.id,
        slug: item.slug || "",
        name: item.name || "Untitled Product",
        price: parseFloat(item.price) || 0,
        images: Array.isArray(item.images) ? item.images : [],
        description: item.description || "",
        category: item.category || "Uncategorized",
        featured: item.featured || false,
        metadata: {},
      }));
    } catch (error) {
      console.error("Error fetching products:", error.message);
      return [];
    }
  },
  ["products"],
  {
    revalidate: 300,
    tags: ["products"],
  }
);

/**
 * Fetch a single product by slug
 * @param {string} slug - Product slug
 * @returns {Promise<Product|null>}
 */
export const getProductBySlug = unstable_cache(
  async (slug) => {
    try {
      const item = await db.getProductBySlug(slug);
      
      if (!item) {
        return null;
      }
      
      return {
        id: item.id,
        slug: item.slug || "",
        name: item.name || "Untitled Product",
        price: parseFloat(item.price) || 0,
        images: Array.isArray(item.images) ? item.images : [],
        description: item.description || "",
        category: item.category || "Uncategorized",
        featured: item.featured || false,
        metadata: {},
      };
    } catch (error) {
      console.error(`Error fetching product with slug "${slug}":`, error.message);
      return null;
    }
  },
  ["product-by-slug"],
  {
    revalidate: 300,
    tags: ["products"],
  }
);

/**
 * Fetch featured products
 * @returns {Promise<Array<Product>>}
 */
export const getFeaturedProducts = unstable_cache(
  async () => {
    try {
      const products = await db.getFeaturedProducts();
      
      return products.map((item) => ({
        id: item.id,
        slug: item.slug || "",
        name: item.name || "Untitled Product",
        price: parseFloat(item.price) || 0,
        images: Array.isArray(item.images) ? item.images : [],
        description: item.description || "",
        category: item.category || "Uncategorized",
        featured: item.featured || false,
        metadata: {},
      }));
    } catch (error) {
      console.error("Error fetching featured products:", error.message);
      return [];
    }
  },
  ["featured-products"],
  {
    revalidate: 300,
    tags: ["products"],
  }
);

/**
 * Fetch distinct categories from products
 * @returns {Promise<Array<string>>}
 */
export const getCategories = unstable_cache(
  async () => {
    try {
      const categories = await db.getCategories();
      return categories.filter((cat) => cat && cat !== "Uncategorized");
    } catch (error) {
      console.error("Error fetching categories:", error.message);
      return [];
    }
  },
  ["categories"],
  {
    revalidate: 300,
    tags: ["products"],
  }
);
