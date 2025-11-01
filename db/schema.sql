-- Products table schema
-- Run this SQL in your Vercel Postgres database to initialize the products table

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  images TEXT,
  description TEXT,
  category TEXT,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);

-- Create index on category for filtering
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);

-- Create index on featured for featured products query
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);

-- Sample seed data (optional - you can delete this section if you don't want sample products)
INSERT INTO products (slug, name, price, images, description, category, featured) VALUES
  (
    'running-shoes-pro',
    'Running Shoes Pro',
    129.99,
    '["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"]'::jsonb,
    'High-performance running shoes designed for speed and comfort. Features breathable mesh upper, responsive cushioning, and durable rubber outsole.',
    'Footwear',
    true
  ),
  (
    'wireless-headphones',
    'Wireless Headphones',
    79.99,
    '["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"]'::jsonb,
    'Premium wireless headphones with active noise cancellation and 30-hour battery life. Comfortable over-ear design with premium sound quality.',
    'Electronics',
    false
  ),
  (
    'premium-yoga-mat',
    'Premium Yoga Mat',
    49.99,
    '["https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800"]'::jsonb,
    'Eco-friendly yoga mat with superior grip and cushioning. Non-slip surface, lightweight, and easy to clean. Perfect for all yoga styles.',
    'Fitness',
    true
  )
ON CONFLICT (slug) DO NOTHING;
