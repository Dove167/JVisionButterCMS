import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import * as db from "@/lib/db";
import { revalidateTag } from "next/cache";

export async function PUT(request, { params }) {
  try {
    const session = await getServerSession();
    
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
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

    const product = await db.updateProduct(parseInt(id), data);
    
    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }
    
    revalidateTag("products");
    
    return NextResponse.json(product);
  } catch (error) {
    console.error("Error updating product:", error);
    
    if (error.message && error.message.includes("duplicate")) {
      return NextResponse.json(
        { error: "A product with this slug already exists" },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const session = await getServerSession();
    
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    
    await db.deleteProduct(parseInt(id));
    
    revalidateTag("products", "page");
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}
