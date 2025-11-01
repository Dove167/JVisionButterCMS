# Quick Start Guide

Get your storefront running in 5 minutes! ⚡

## Prerequisites

- **Bun** installed ([install here](https://bun.sh/))
- **ButterCMS account** ([sign up free](https://buttercms.com/))

## Step 1: Install Dependencies (30 seconds)

```bash
bun install
```

## Step 2: Get Your ButterCMS API Key (2 minutes)

1. Log in to [ButterCMS](https://buttercms.com/login/)
2. Go to **Settings** (gear icon in sidebar)
3. Copy your **Read API Token**

## Step 3: Configure Environment (30 seconds)

```bash
cp .env.example .env.local
```

Edit `.env.local` and paste your API key:

```env
BUTTERCMS_API_KEY=your_actual_api_key_here
```

## Step 4: Set Up Product Content Type (2 minutes)

1. In ButterCMS dashboard, go to **Content Fields** → **+ New Content Field**
2. Select **Collection**
3. Name it **"Product"** (API name: `product`)
4. Add these fields:

| Field Name | Type | Required |
|------------|------|----------|
| slug | Short Text | ✅ Yes |
| name | Short Text | ✅ Yes |
| price | Number | ✅ Yes |
| images | Media (array) | No |
| description | WYSIWYG | No |
| category | Short Text | No |
| featured | Boolean | No |

**Detailed instructions:** See [`docs/buttercms-setup.md`](./docs/buttercms-setup.md)

## Step 5: Add Sample Product (1 minute)

1. Go to **Content** → **Product** → **+ New**
2. Fill in:
   - **Slug:** `test-product`
   - **Name:** `Test Product`
   - **Price:** `99.99`
   - **Category:** `Test`
   - **Featured:** Check ✅
3. Click **Publish**

## Step 6: Run Development Server (10 seconds)

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

You should see your test product displayed!

## What's Next?

- Add more products in ButterCMS
- Customize colors in `app/globals.css`
- Add more pages (e.g., product detail page)
- Deploy to Vercel (see README.md)

## Common Issues

### "No Products Found"

- Make sure products are **Published** (not Draft)
- Verify API key is correct in `.env.local`
- Restart dev server after adding API key

### "API Key Missing" Error

- Check `.env.local` file exists
- Verify the file is named exactly `.env.local` (not `.env` or `.env.development`)
- Restart dev server

### Still having issues?

See the comprehensive troubleshooting guide in [`docs/buttercms-setup.md`](./docs/buttercms-setup.md)

---

**Need help?** Check out the full [README.md](./README.md) for detailed documentation.
