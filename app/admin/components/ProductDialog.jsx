"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import ProductThumbnail from "@/components/ProductThumbnail";

export default function ProductDialog({ open, onOpenChange, product, onSave }) {
  const [formData, setFormData] = useState({
    slug: "",
    name: "",
    price: "",
    images: "",
    description: "",
    category: "",
    featured: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState([]);

  useEffect(() => {
    if (product) {
      setFormData({
        slug: product.slug || "",
        name: product.name || "",
        price: product.price?.toString() || "",
        images: Array.isArray(product.images) ? product.images.join(", ") : product.images || "",
        description: product.description || "",
        category: product.category || "",
        featured: product.featured || false,
      });
      setImagePreview(product.images || []);
    } else {
      setFormData({
        slug: "",
        name: "",
        price: "",
        images: "",
        description: "",
        category: "",
        featured: false,
      });
      setImagePreview([]);
    }
    setError("");
  }, [product, open]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!formData.slug || !formData.name || !formData.price) {
      setError("Please fill in all required fields");
      setLoading(false);
      return;
    }

    const priceNum = parseFloat(formData.price);
    if (isNaN(priceNum) || priceNum < 0) {
      setError("Please enter a valid price");
      setLoading(false);
      return;
    }

    const slugRegex = /^[a-z0-9-]+$/;
    if (!slugRegex.test(formData.slug)) {
      setError("Slug must contain only lowercase letters, numbers, and hyphens");
      setLoading(false);
      return;
    }

    try {
      await onSave({
        ...formData,
        price: priceNum,
        images: formData.images
          .split(",")
          .map((url) => url.trim())
          .filter((url) => url),
      });
    } catch (err) {
      setError(err.message || "Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-gray-800">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {product ? "Edit Product" : "Add New Product"}
          </DialogTitle>
          <DialogDescription className="text-base">
            {product
              ? "Update the product information below"
              : "Fill in the product details to add a new product"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                Product Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., Running Shoes Pro"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">
                Slug <span className="text-red-500">*</span>
              </Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) =>
                  setFormData({ ...formData, slug: e.target.value.toLowerCase() })
                }
                placeholder="e.g., running-shoes-pro"
                pattern="[a-z0-9-]+"
                required
              />
              <p className="text-xs text-muted-foreground">
                Lowercase letters, numbers, and hyphens only
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">
                Price <span className="text-red-500">*</span>
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                placeholder="0.00"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                placeholder="e.g., Footwear, Electronics"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="images">Image URLs</Label>
            <Textarea
              id="images"
              value={formData.images}
              onChange={(e) => {
                const value = e.target.value;
                setFormData({ ...formData, images: value });
                const urls = value
                  .split(",")
                  .map((url) => url.trim())
                  .filter((url) => url);
                setImagePreview(urls);
              }}
              placeholder="Comma-separated URLs, e.g., https://example.com/image1.jpg, https://example.com/image2.jpg"
              rows={2}
            />
            <p className="text-xs text-muted-foreground">
              Enter image URLs separated by commas
            </p>
            {imagePreview.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {imagePreview.map((url, index) => (
                  <ProductThumbnail
                    key={index}
                    src={url}
                    alt={`Preview ${index + 1}`}
                    className="w-16 h-16 object-cover rounded border border-gray-600"
                  />
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Product description..."
              rows={4}
            />
          </div>

          <div className="flex items-center space-x-3 pt-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) =>
                setFormData({ ...formData, featured: e.target.checked })
              }
              className="h-5 w-5 rounded border-gray-300"
            />
            <Label htmlFor="featured" className="cursor-pointer text-base">
              Featured Product
            </Label>
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
              size="lg"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading} size="lg">
              {loading ? "Saving..." : product ? "Update Product" : "Create Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
