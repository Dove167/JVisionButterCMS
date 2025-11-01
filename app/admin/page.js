"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Pencil, Trash2, AlertCircle, CheckCircle2 } from "lucide-react";
import ProductDialog from "./components/ProductDialog";
import ProductThumbnail from "@/components/ProductThumbnail";

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login");
    }
  }, [status, router]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();
      setProducts(data);
      setError("");
    } catch (err) {
      setError("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setDialogOpen(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete product");

      setSuccess("Product deleted successfully");
      setTimeout(() => setSuccess(""), 3000);
      fetchProducts();
    } catch (err) {
      setError("Failed to delete product. Please try again.");
      setTimeout(() => setError(""), 5000);
    }
  };

  const handleSave = async (productData) => {
    try {
      const url = editingProduct
        ? `/api/products/${editingProduct.id}`
        : "/api/products";
      
      const method = editingProduct ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to save product");
      }

      setSuccess(
        editingProduct
          ? "Product updated successfully"
          : "Product created successfully"
      );
      setTimeout(() => setSuccess(""), 3000);
      setDialogOpen(false);
      fetchProducts();
    } catch (err) {
      throw err;
    }
  };

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-100">Products</h2>
          <p className="text-base text-gray-400 mt-1">
            Manage your store products
          </p>
        </div>
        <Button onClick={handleAdd} size="lg" className="bg-gray-600 hover:bg-gray-700">
          <Plus className="h-5 w-5" />
          Add Product
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="border-green-500 bg-green-50 text-green-900">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertTitle>Success</AlertTitle>
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      {products.length === 0 ? (
        <Alert className="py-6">
          <AlertCircle className="h-5 w-5" />
          <AlertTitle className="text-lg font-semibold">No Products</AlertTitle>
          <AlertDescription className="text-base mt-2">
            Get started by adding your first product.
          </AlertDescription>
        </Alert>
      ) : (
        <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-700">
                  <TableHead className="font-semibold text-gray-200">Name</TableHead>
                  <TableHead className="font-semibold text-gray-200">Slug</TableHead>
                  <TableHead className="font-semibold text-gray-200">Category</TableHead>
                  <TableHead className="font-semibold text-gray-200">Price</TableHead>
                  <TableHead className="font-semibold text-gray-200">Featured</TableHead>
                  <TableHead className="text-right font-semibold text-gray-200">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                      <TableCell className="font-medium text-gray-100">
                        <div className="flex items-center gap-3">
                          {product.images && product.images.length > 0 && (
                            <ProductThumbnail
                              src={product.images[0]}
                              alt={product.name}
                              className="w-10 h-10 object-cover rounded border border-gray-600 flex-shrink-0"
                            />
                          )}
                          {product.name}
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-400">
                        {product.slug}
                      </TableCell>
                    <TableCell>
                      {product.category && (
                        <Badge variant="outline" className="border-gray-600 text-gray-300">{product.category}</Badge>
                      )}
                    </TableCell>
                    <TableCell className="font-semibold text-gray-200">${parseFloat(product.price).toFixed(2)}</TableCell>
                    <TableCell>
                      {product.featured && (
                        <Badge className="bg-gray-600">Featured</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(product)}
                          className="border-gray-600 hover:bg-gray-700"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(product.id)}
                          className="border-gray-600 hover:bg-gray-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      <ProductDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        product={editingProduct}
        onSave={handleSave}
      />
    </div>
  );
}
