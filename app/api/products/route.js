import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import * as db from "@/lib/db";
import { revalidateTag } from "next/cache";

export async function GET() {
  try {
    const products = await db.getProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const session = await getServerSession();
    
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const data = await request.json();
    
    if (!data.slug || !data.name || data.price === undefined) {
      return NextResponse.json(
        { error: "Missing required fields: slug, name, price" },
        { status: 400 }
      );
    }

    if (typeof data.images === 'string') {
      data.images = data.images
        .split(',')
        .map(url => url.trim())
        .filter(url => url);
    }

    const product = await db.createProduct(data);
    
    revalidateTag("products");
    
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    
    if (error.message && error.message.includes("duplicate")) {
      return NextResponse.json(
        { error: "A product with this slug already exists" },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
