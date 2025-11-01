# Admin Panel Setup Guide

This guide will walk you through setting up the admin panel and Vercel Postgres database for your storefront application.

## Table of Contents

1. [Overview](#overview)
2. [Set Up Vercel Postgres](#set-up-vercel-postgres)
3. [Run Database Migration](#run-database-migration)
4. [Configure Environment Variables](#configure-environment-variables)
5. [Set Up Admin Credentials](#set-up-admin-credentials)
6. [Access the Admin Panel](#access-the-admin-panel)
7. [Managing Products](#managing-products)
8. [Troubleshooting](#troubleshooting)

---

## Overview

The admin panel allows you to manage products without any monthly SaaS subscription fees. It includes:

- ✅ Product management (add, edit, delete)
- ✅ Works with any Postgres provider (Supabase, Neon, Vercel, self-hosted, etc.)
- ✅ Secure authentication
- ✅ No external CMS dependencies
- ✅ Automatic ISR cache revalidation

---

## Set Up Postgres Database

This application works with **any Postgres provider**. Choose the one that fits your needs:

### Option 1: Supabase (Recommended for Production)

1. **Create a Project**
   - Go to [Supabase Dashboard](https://supabase.com/dashboard)
   - Click **"New Project"**
   - Choose an organization or create one
   - Enter project details and wait for setup to complete

2. **Get Connection String**
   - Go to **Project Settings** → **Database**
   - Find the **Connection string** section
   - Choose **"Connection pooling"** for serverless environments
   - Copy the connection string (URI format)
   - Replace `[YOUR-PASSWORD]` with your actual database password

3. **Connection String Format**
   ```
   postgres://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres
   ```

### Option 2: Vercel Postgres

1. **Create or Select Your Project**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Select your project or create a new one

2. **Create Postgres Database**
   - Navigate to the **Storage** tab
   - Click **"Create Database"**
   - Select **"Postgres"**
   - Choose a name for your database (e.g., `storefront-db`)
   - Select a region (choose closest to your users)
   - Click **"Create"**

3. **Get Connection Strings**
   - Once created, click on your database
   - Go to the **".env.local"** tab
   - Copy the `POSTGRES_URL` variable

### Option 3: Neon

1. **Create a Project**
   - Go to [Neon Console](https://console.neon.tech/)
   - Click **"Create Project"**
   - Choose a region and PostgreSQL version
   - Click **"Create Project"**

2. **Get Connection String**
   - Copy the connection string from the dashboard
   - It will be in the format: `postgres://user:password@host/database`

### Option 4: Self-Hosted or Other Provider

Any standard Postgres database will work. You just need a connection string in this format:

```
postgres://username:password@hostname:port/database
```

Or with SSL:
```
postgres://username:password@hostname:port/database?sslmode=require
```

---

## Run Database Migration

After setting up your Postgres database, you need to initialize the products table.

### Method 1: Using Your Provider's SQL Editor

**Supabase:**
1. Go to your Supabase project dashboard
2. Click **"SQL Editor"** in the left sidebar
3. Copy the contents of `db/schema.sql` from your project
4. Paste it into the SQL editor
5. Click **"Run"** or press Ctrl+Enter
6. You should see a success message

**Vercel:**
1. Go to your Vercel Postgres database in the dashboard
2. Click on the **"Query"** tab
3. Copy the contents of `db/schema.sql` from your project
4. Paste it into the SQL editor
5. Click **"Run Query"**
6. You should see a success message

**Neon:**
1. Go to your Neon project
2. Click **"SQL Editor"**
3. Copy the contents of `db/schema.sql` from your project
4. Paste it into the SQL editor
5. Click **"Run"**
6. You should see a success message

### Method 2: Using psql Command Line

If you have `psql` installed (works with any provider):

```bash
# Using the connection string from your .env.local
psql "$POSTGRES_URL" < db/schema.sql
```

### Verify Migration

The migration creates:
- `products` table with all required fields
- Indexes for performance optimization
- 3 sample products (optional - you can delete these)

---

## Configure Environment Variables

### For Local Development

Create a `.env.local` file in your project root:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
# Postgres Database (from your provider: Supabase, Neon, Vercel, etc.)
# Only POSTGRES_URL is required
POSTGRES_URL=postgres://user:password@host:port/database

# Examples for different providers:
# Supabase: postgres://postgres.xxxxx:[PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres
# Vercel: postgres://default:[PASSWORD]@ep-xxxxx.us-east-1.postgres.vercel-storage.com:5432/verceldb
# Neon: postgres://user:[PASSWORD]@ep-xxxxx.us-east-2.aws.neon.tech/neondb

# Admin Credentials (change these!)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password-here

# NextAuth Configuration
NEXTAUTH_SECRET=generate-a-random-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

### For Production (Vercel or any platform)

Add the following environment variables to your deployment platform:

1. Go to your project settings (e.g., Vercel Dashboard)
2. Navigate to **Environment Variables**
3. Add the following:
   - `POSTGRES_URL` = Your database connection string (from Supabase, Neon, Vercel, etc.)
   - `ADMIN_USERNAME` = `admin` (or your preferred username)
   - `ADMIN_PASSWORD` = `your-secure-password`
   - `NEXTAUTH_SECRET` = Generate using: `openssl rand -base64 32`
   - `NEXTAUTH_URL` = Your production URL (e.g., `https://yoursite.vercel.app`)

**Note:** If you're using Vercel Postgres and connected the database through the dashboard, the `POSTGRES_URL` is automatically set for you.

---

## Set Up Admin Credentials

### Generate NextAuth Secret

Generate a secure secret for NextAuth:

```bash
# Using OpenSSL (Mac/Linux)
openssl rand -base64 32

# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Copy the output and set it as `NEXTAUTH_SECRET` in your `.env.local` file.

### Set Admin Password

⚠️ **Security Best Practices:**

- Use a strong password (minimum 12 characters)
- Mix uppercase, lowercase, numbers, and symbols
- Don't use common words or patterns
- Store the password securely (password manager recommended)

Example strong password: `Tr0ng!Passw0rd#2024$Admin`

---

## Access the Admin Panel

### Start Development Server

```bash
bun run dev
```

### Login to Admin Panel

1. Navigate to [http://localhost:3000/admin](http://localhost:3000/admin)
2. You'll be redirected to the login page
3. Enter your credentials:
   - **Username:** The value from `ADMIN_USERNAME` (default: `admin`)
   - **Password:** The value from `ADMIN_PASSWORD`
4. Click **"Sign In"**

### First Login

After successful login, you'll see:
- Product list (empty or with sample products)
- **"Add Product"** button
- Navigation header with logout button

---

## Managing Products

### Add a New Product

1. Click the **"Add Product"** button
2. Fill in the product form:
   - **Product Name** (required): e.g., "Running Shoes Pro"
   - **Slug** (required): URL-friendly identifier, e.g., "running-shoes-pro"
     - Use lowercase letters, numbers, and hyphens only
     - Must be unique
   - **Price** (required): e.g., 129.99
   - **Category**: e.g., "Footwear", "Electronics", "Fitness"
   - **Image URLs**: Comma-separated list of image URLs
     - Example: `https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800`
     - Use Unsplash, Pexels, or your own CDN
   - **Description**: Full product description
   - **Featured**: Check to display as a featured product
3. Click **"Create"**

### Edit a Product

1. Find the product in the table
2. Click the **pencil icon** (Edit button)
3. Modify the fields
4. Click **"Update"**

### Delete a Product

1. Find the product in the table
2. Click the **trash icon** (Delete button)
3. Confirm the deletion
4. The product will be permanently removed

### Product Image Tips

**Free Stock Photo Sources:**
- [Unsplash](https://unsplash.com/) - High-quality free images
- [Pexels](https://pexels.com/) - Free stock photos
- [Pixabay](https://pixabay.com/) - Free images and videos

**Example Image URLs:**
```
https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800
https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800
https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800
```

**Using Multiple Images:**
```
https://example.com/image1.jpg, https://example.com/image2.jpg, https://example.com/image3.jpg
```

---

## Troubleshooting

### Problem: "Unauthorized" Error in Admin Panel

**Cause:** Session expired or not logged in.

**Solution:**
1. Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Sign in again with your credentials

### Problem: "Failed to fetch products" Error

**Cause:** Database connection issue or table doesn't exist.

**Solution:**
1. Verify database connection strings in `.env.local`
2. Check if migration was run successfully
3. Test database connection:
   ```bash
   psql "$POSTGRES_URL" -c "SELECT * FROM products LIMIT 1;"
   ```

### Problem: Login Credentials Not Working

**Cause:** Environment variables not loaded or incorrect values.

**Solution:**
1. Check `.env.local` has correct `ADMIN_USERNAME` and `ADMIN_PASSWORD`
2. Restart development server after changing `.env.local`
3. Clear browser cache/cookies
4. Ensure no trailing spaces in credentials

### Problem: "A product with this slug already exists"

**Cause:** Duplicate slug - slugs must be unique.

**Solution:**
1. Choose a different slug
2. Or delete/edit the existing product with that slug

### Problem: Products Not Showing on Frontend

**Cause:** ISR cache not revalidated yet.

**Solution:**
1. Wait up to 5 minutes for ISR to update
2. Or force refresh by deleting `.next` folder:
   ```bash
   rm -rf .next
   bun run dev
   ```

### Problem: Images Not Displaying

**Cause:** Image URLs blocked by Next.js image optimization.

**Solution:**
1. Ensure URLs are HTTPS
2. Use trusted CDNs (Unsplash, Pexels work by default)
3. If using custom domains, add to `next.config.mjs`:
   ```js
   images: {
     remotePatterns: [
       {
         protocol: 'https',
         hostname: 'your-cdn.com',
       },
     ],
   }
   ```

### Problem: Can't Access Admin in Production

**Cause:** Environment variables not set in Vercel.

**Solution:**
1. Go to Vercel Dashboard → Project → Settings → Environment Variables
2. Ensure all required variables are set:
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (your production URL)
3. Redeploy the project

---

## Database Schema Reference

### Products Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Auto-incrementing ID |
| `slug` | TEXT | UNIQUE, NOT NULL | URL-friendly identifier |
| `name` | TEXT | NOT NULL | Product name |
| `price` | DECIMAL(10,2) | NOT NULL | Product price |
| `images` | JSONB | DEFAULT '[]' | Array of image URLs |
| `description` | TEXT | | Product description |
| `category` | TEXT | | Product category |
| `featured` | BOOLEAN | DEFAULT false | Featured flag |
| `created_at` | TIMESTAMP | DEFAULT NOW() | Creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT NOW() | Last update timestamp |

### Indexes

- `idx_products_slug` on `slug` - Fast slug lookups
- `idx_products_category` on `category` - Category filtering
- `idx_products_featured` on `featured` - Featured products query

---

## Security Best Practices

1. **Use Strong Passwords**
   - Minimum 12 characters
   - Mix of uppercase, lowercase, numbers, and symbols

2. **Keep Credentials Secret**
   - Never commit `.env.local` to Git
   - Use different credentials for production
   - Store production credentials in Vercel dashboard only

3. **Rotate Passwords Regularly**
   - Change admin password every 3-6 months
   - Generate new `NEXTAUTH_SECRET` periodically

4. **Monitor Access**
   - Check Vercel logs for suspicious activity
   - Use Vercel's built-in analytics

5. **Use HTTPS in Production**
   - Vercel provides HTTPS automatically
   - Never use HTTP for admin panel in production

---

## Key Files

- `db/schema.sql` - Database schema and seed data
- `lib/db.js` - Database helper functions
- `lib/products.js` - Product data fetching with ISR caching
- `app/admin/page.js` - Admin dashboard
- `app/admin/login/page.js` - Login page
- `app/api/products/route.js` - Product CRUD API
- `app/api/auth/[...nextauth]/route.js` - Authentication

---

## Support

For issues with:
- **Supabase**: [Supabase Docs](https://supabase.com/docs)
- **Vercel Postgres**: [Vercel Docs](https://vercel.com/docs/storage/vercel-postgres)
- **Neon**: [Neon Docs](https://neon.tech/docs)
- **Postgres.js**: [GitHub Repository](https://github.com/porsager/postgres)
- **Next.js**: [Next.js Docs](https://nextjs.org/docs)
- **NextAuth**: [NextAuth.js Docs](https://next-auth.js.org/)

---

**You're all set! 🎉 Your self-hosted admin panel is ready to use.**

No monthly fees. Full control. Easy management.
