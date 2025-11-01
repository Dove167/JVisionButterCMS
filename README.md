# Modern Storefront

A modern, high-performance e-commerce storefront built with cutting-edge web technologies. This project features a self-hosted admin panel and database, eliminating the need for expensive third-party CMS subscriptions.

## 🚀 Tech Stack

- **[Bun](https://bun.sh/)** - Fast all-in-one JavaScript runtime and package manager
- **[Next.js 16](https://nextjs.org/)** - React framework with App Router for optimal performance
- **[React 19](https://react.dev/)** - Latest React with Server Components
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Modern utility-first CSS framework
- **[Shadcn UI](https://ui.shadcn.com/)** - Beautiful, accessible component library
- **[Postgres](https://www.postgresql.org/)** - Works with any Postgres provider (Supabase, Neon, Vercel, etc.)
- **[NextAuth.js](https://next-auth.js.org/)** - Authentication for Next.js
- **[Lucide React](https://lucide.dev/)** - Beautiful icon library

## ✨ Features

- ⚡️ **Blazing Fast** - Built with Bun for ultra-fast package management and runtime
- 🎨 **Modern UI** - Beautiful, responsive design with Shadcn UI components
- 🔄 **ISR (Incremental Static Regeneration)** - Content updates automatically every 5 minutes
- 🛡️ **Self-Hosted Admin Panel** - Manage products without monthly SaaS fees
- 🗄️ **Flexible Database** - Works with any Postgres provider (Supabase, Neon, Vercel, etc.)
- 🔒 **Secure Authentication** - Protected admin panel with NextAuth.js
- 🎯 **Type-Safe** - JSDoc type hints for better developer experience
- 🌐 **SEO Optimized** - Server-side rendering with Next.js App Router
- 📱 **Fully Responsive** - Works perfectly on all device sizes
- ♿️ **Accessible** - Built with accessibility in mind using Shadcn UI

## 📋 Prerequisites

- **Bun** (v1.0 or higher) - [Install Bun](https://bun.sh/docs/installation)
- **Node.js** (v18.0 or higher) - Required for Next.js
- **Postgres Database** - Any provider works: [Supabase](https://supabase.com/), [Neon](https://neon.tech/), [Vercel](https://vercel.com/storage/postgres), etc.

## 🛠️ Local Development Setup

### 1. Install Dependencies

```bash
bun install
```

### 2. Set Up Postgres Database

You need a Postgres database to store products. This application works with **any Postgres provider**.

**Option A: Supabase (Recommended for Production)**

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Go to **Project Settings** → **Database**
4. Copy the connection string (use the pooled connection for serverless)

**Option B: Vercel Postgres**

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Navigate to **Storage** → **Create Database** → **Postgres**
3. Name your database (e.g., `storefront-db`)
4. Copy the connection strings from the `.env.local` tab

**Option C: Neon**

1. Go to [Neon Console](https://console.neon.tech/)
2. Create a new project
3. Copy the connection string from the dashboard

**Option D: Self-hosted or other provider**

Any standard Postgres connection string will work. Just set the `POSTGRES_URL` environment variable.

See detailed instructions in [`docs/admin-setup.md`](./docs/admin-setup.md)

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
# Postgres Database (from your provider: Supabase, Neon, Vercel, etc.)
# Only POSTGRES_URL is required - the application will use it for all connections
POSTGRES_URL=postgres://user:password@host:port/database

# Optional: Additional connection strings (used by some providers like Vercel)
# POSTGRES_PRISMA_URL=postgres://...
# POSTGRES_URL_NON_POOLING=postgres://...
# POSTGRES_USER=default
# POSTGRES_HOST=...
# POSTGRES_PASSWORD=...
# POSTGRES_DATABASE=verceldb

# Admin Credentials (change these!)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password

# NextAuth Configuration
NEXTAUTH_SECRET=generate-a-random-secret-key
NEXTAUTH_URL=http://localhost:3000
```

**Generate NextAuth Secret:**
```bash
openssl rand -base64 32
```

### 4. Run Database Migration

Initialize the products table using the SQL client provided by your database:

**Using Supabase SQL Editor:**
1. Go to your Supabase project dashboard
2. Click **SQL Editor**
3. Copy contents of `db/schema.sql` and run it

**Using Vercel Dashboard SQL Editor:**
1. Go to your database in Vercel dashboard
2. Click **Query** tab
3. Copy contents of `db/schema.sql` and run it

**Using Neon Console:**
1. Go to your Neon project
2. Click **SQL Editor**
3. Copy contents of `db/schema.sql` and run it

**Using psql (any provider):**
```bash
psql "$POSTGRES_URL" < db/schema.sql
```

### 5. Run Development Server

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Access Admin Panel

1. Navigate to [http://localhost:3000/admin](http://localhost:3000/admin)
2. Login with your credentials (from `.env.local`)
3. Start adding products!

## 🏗️ Build for Production

```bash
bun run build
```

This creates an optimized production build in the `.next` directory.

## 🚀 Start Production Server

```bash
bun run start
```

Runs the production build locally.

## 📦 Project Structure

```
.
├── app/
│   ├── admin/             # Admin panel
│   │   ├── components/    # Admin-specific components
│   │   ├── login/         # Admin login page
│   │   ├── page.js        # Admin dashboard
│   │   └── layout.js      # Admin layout
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth authentication
│   │   └── products/      # Product CRUD endpoints
│   ├── layout.js          # Root layout
│   ├── page.js            # Homepage with product grid
│   ├── loading.js         # Loading skeleton UI
│   ├── error.js           # Error boundary
│   └── globals.css        # Global styles
├── components/
│   └── ui/                # Shadcn UI components
│       ├── button.jsx
│       ├── card.jsx
│       ├── badge.jsx
│       ├── table.jsx
│       ├── dialog.jsx
│       ├── input.jsx
│       ├── textarea.jsx
│       ├── label.jsx
│       ├── skeleton.jsx
│       └── alert.jsx
├── lib/
│   ├── db.js              # Database helper functions
│   ├── products.js        # Product data fetching with ISR
│   └── utils.js           # Utility functions
├── db/
│   └── schema.sql         # Database schema and seed data
├── docs/
│   └── admin-setup.md     # Detailed admin panel setup guide
├── public/                # Static assets
├── .env.example           # Environment variables template
├── components.json        # Shadcn UI configuration
├── jsconfig.json          # JavaScript configuration
├── next.config.mjs        # Next.js configuration
└── package.json           # Dependencies and scripts
```

## 🌐 Deployment to Vercel

### Deploy Steps

1. **Push code to GitHub**

2. **Import to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click **"Add New Project"**
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Set up Postgres database**
   - In your Vercel project, go to **Storage** tab
   - Create a new Postgres database
   - Connect it to your project (environment variables are added automatically)

4. **Add additional environment variables**
   - `ADMIN_USERNAME` = Your admin username
   - `ADMIN_PASSWORD` = Your secure admin password
   - `NEXTAUTH_SECRET` = Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL` = Your production URL (e.g., `https://yoursite.vercel.app`)

5. **Run database migration**
   - Go to your database's Query tab in Vercel
   - Copy and run the SQL from `db/schema.sql`

6. **Deploy**
   - Vercel will automatically deploy
   - Access admin panel at `https://yoursite.vercel.app/admin`

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `POSTGRES_URL` | Postgres connection string (from any provider) | Yes |
| `ADMIN_USERNAME` | Admin panel username | Yes |
| `ADMIN_PASSWORD` | Admin panel password | Yes |
| `NEXTAUTH_SECRET` | NextAuth secret key | Yes |
| `NEXTAUTH_URL` | Site URL for NextAuth | Yes |

**Note:** Only `POSTGRES_URL` is required for the database. The application works with any standard Postgres connection string from providers like Supabase, Neon, Vercel, or self-hosted instances.

## 🛡️ Admin Panel Features

Access at `/admin` after logging in:

- ✅ **Product List** - View all products in a sortable table
- ✅ **Add Products** - Create new products with form validation
- ✅ **Edit Products** - Update existing product information
- ✅ **Delete Products** - Remove products with confirmation
- ✅ **Image Management** - Support for multiple product images
- ✅ **Featured Products** - Mark products as featured
- ✅ **Categories** - Organize products by category
- ✅ **Real-time Updates** - Changes reflect on frontend via ISR

### Managing Products

1. **Add Product**: Click "Add Product" button → Fill form → Click "Create"
2. **Edit Product**: Click pencil icon → Modify fields → Click "Update"
3. **Delete Product**: Click trash icon → Confirm deletion

See [`docs/admin-setup.md`](./docs/admin-setup.md) for detailed instructions.

## 📚 Database Schema

### Products Table

```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  images JSONB DEFAULT '[]',
  description TEXT,
  category TEXT,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## 🎨 Customization

### Colors & Theme

Edit `app/globals.css` to customize the color scheme:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96.1%;
  /* ... more variables */
}
```

### Add More Shadcn Components

```bash
npx shadcn@latest add <component-name>
```

## 🐛 Troubleshooting

### Database Connection Issues

**Solution:** 
- Verify connection strings in `.env.local`
- Test connection: `psql "$POSTGRES_URL" -c "SELECT 1;"`
- Ensure migration was run successfully

### Login Not Working

**Solution:**
- Check `ADMIN_USERNAME` and `ADMIN_PASSWORD` in `.env.local`
- Restart dev server after changing environment variables
- Clear browser cache/cookies

### Products Not Showing

**Solution:**
- Check database has products: `psql "$POSTGRES_URL" -c "SELECT * FROM products;"`
- Wait up to 5 minutes for ISR to revalidate
- Or delete `.next` folder and restart

### Images Not Displaying

**Solution:**
- Use HTTPS image URLs
- Use trusted CDNs (Unsplash, Pexels work by default)
- Add custom domains to `next.config.mjs` if needed

See [`docs/admin-setup.md`](./docs/admin-setup.md) for more troubleshooting help.

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start development server |
| `bun run build` | Build for production |
| `bun run start` | Start production server |
| `bun run lint` | Run ESLint |

## 🎯 Key Differences from ButterCMS Version

- ❌ **No monthly subscription fees** ($0 vs $89/month)
- ✅ **Self-hosted** - Complete control over your data
- ✅ **Built-in admin panel** - No external dashboard needed
- ✅ **Unlimited products** - No CMS tier limitations
- ✅ **Custom features** - Easy to extend and customize
- ✅ **No API rate limits** - Query your database as much as you need

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🔗 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Bun Documentation](https://bun.sh/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Shadcn UI Documentation](https://ui.shadcn.com/)
- [Postgres.js Documentation](https://github.com/porsager/postgres)
- [Supabase Documentation](https://supabase.com/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [Vercel Deployment Guide](https://vercel.com/docs)

## 💡 Tips

- Products update automatically via ISR every 5 minutes - no rebuild needed
- Use the admin panel's image URL field with comma-separated URLs for multiple images
- Free image sources: [Unsplash](https://unsplash.com/), [Pexels](https://pexels.com/)
- Add more UI components: `npx shadcn@latest add <component>`
- Monitor database usage in Vercel dashboard

---

**Built with ❤️ using modern web technologies - No SaaS subscriptions required!**
