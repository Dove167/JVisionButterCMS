import { getProducts } from "@/lib/products";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, ShoppingCart, Star, Zap, Shield, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ProductThumbnail from "@/components/ProductThumbnail";

export const revalidate = 300;

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-600/20 to-gray-500/20"></div>
        <div className="container mx-auto px-4 py-20 max-w-7xl relative">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-gray-800/90 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium text-gray-200 shadow-lg">
              <Zap className="w-4 h-4 text-gray-400" />
              <span>Powered by Next.js, Bun, Tailwind CSS, Shadcn UI, and Vercel Postgres</span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-gray-100 via-gray-300 to-gray-400 bg-clip-text text-transparent leading-tight">
              Modern
              <br />
              Storefront
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Experience the future of e-commerce with our cutting-edge platform.
              Fast, secure, and beautifully designed for the modern shopper.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Button size="lg" className="bg-gradient-to-r from-gray-600 to-gray-500 hover:from-gray-700 hover:to-gray-600 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Shop Now
              </Button>
              <Button variant="outline" size="lg" className="border-2 border-gray-600 hover:border-gray-500 px-8 py-4 text-lg font-semibold bg-gray-800/80 backdrop-blur-sm text-gray-200 hover:bg-gray-700/80">
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gray-500/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gray-600/30 rounded-full blur-3xl"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed min-w-[400px]">
              Built with modern technology for exceptional performance and user experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-xl bg-gradient-to-br from-gray-700 to-gray-800 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-600 rounded-2xl mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-100 mb-4">Lightning Fast</h3>
                <p className="text-gray-300">Optimized performance with Next.js and edge computing for instant loading</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl bg-gradient-to-br from-gray-700 to-gray-800 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-600 rounded-2xl mb-6">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-100 mb-4">Secure & Reliable</h3>
                <p className="text-gray-300">Enterprise-grade security with Vercel Postgres and modern authentication</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl bg-gradient-to-br from-gray-700 to-gray-800 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-600 rounded-2xl mb-6">
                  <Truck className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-100 mb-4">Seamless Experience</h3>
                <p className="text-gray-300">Beautifully crafted UI with Shadcn components for intuitive navigation</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          {products.length === 0 ? (
            <div className="max-w-4xl mx-auto">
              <Card className="border-2 border-dashed border-gray-600 bg-gradient-to-br from-gray-800 to-gray-900 shadow-xl">
                <CardContent className="flex flex-col items-center justify-center py-20 px-8 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-gray-600 to-gray-700 rounded-3xl mb-8">
                    <ShoppingCart className="w-10 h-10 text-gray-400" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-gray-100 mb-6">No Products Yet</CardTitle>
                  <CardDescription className="text-xl text-gray-300 mb-10 max-w-md">
                    Let's get your store set up and start showcasing amazing products to your customers!
                  </CardDescription>
                  <div className="w-full max-w-lg bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
                    <h4 className="font-bold text-gray-100 mb-6 text-xl text-left">Quick Setup Guide:</h4>
                    <ol className="text-left space-y-4 text-gray-300">
                      <li className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 text-white text-sm font-bold flex items-center justify-center">1</div>
                        <div>
                          <p className="font-semibold">Set up your database</p>
                          <p className="text-sm text-gray-500">Configure Vercel Postgres for data storage</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 text-white text-sm font-bold flex items-center justify-center">2</div>
                        <div>
                          <p className="font-semibold">Run database migration</p>
                          <p className="text-sm text-gray-500">Execute the schema setup script</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 text-white text-sm font-bold flex items-center justify-center">3</div>
                        <div>
                          <p className="font-semibold">Access admin panel</p>
                          <p className="text-sm text-gray-500">Log in to manage your products</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-700 text-white text-sm font-bold flex items-center justify-center">4</div>
                        <div>
                          <p className="font-semibold">Add your first product</p>
                          <p className="text-sm text-gray-500">Start building your catalog</p>
                        </div>
                      </li>
                    </ol>
                    <div className="mt-8 pt-6 border-t border-gray-600">
                      <Link href="/admin">
                        <Button className="w-full bg-gradient-to-r from-gray-600 to-gray-500 hover:from-gray-700 hover:to-gray-600 text-white py-3 text-lg font-semibold">
                          Go to Admin Panel
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <>
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-3 bg-gray-800/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg mb-8">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <Badge variant="secondary" className="text-lg px-4 py-2 font-semibold bg-gray-700 text-gray-200">
                    {products.length} {products.length === 1 ? "Product" : "Products"} Available
                  </Badge>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
                  Featured Products
                </h2>
                <p className="text-xl text-gray-300">
                  Discover our carefully curated selection
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {products.map((product) => (
                  <Card key={product.slug} className="group overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] bg-gray-800/90 backdrop-blur-sm border-0">
                    <CardHeader className="p-0 relative">
                      {product.images && product.images.length > 0 ? (
                        <div className="relative w-full aspect-square overflow-hidden bg-gradient-to-br from-gray-700 to-gray-800">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                          />
                          {product.featured && (
                            <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                              Featured
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="w-full aspect-square bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                          <ShoppingCart className="w-16 h-16 text-gray-400" />
                        </div>
                      )}
                    </CardHeader>

                    <CardContent className="p-6">
                      <div className="flex items-start gap-3 mb-3">
                        {product.images && product.images.length > 0 && (
                          <ProductThumbnail
                            src={product.images[0]}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded border border-gray-600 flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-xl text-gray-100 group-hover:text-gray-300 transition-colors line-clamp-2">
                            {product.name}
                          </CardTitle>
                        </div>
                      </div>
                      <CardDescription className="line-clamp-2 mb-4 text-gray-400">
                        {product.description.replace(/<[^>]*>/g, "")}
                      </CardDescription>
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent">
                          ${product.price.toFixed(2)}
                        </span>
                        {product.category && (
                          <Badge variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-gray-200">
                            {product.category}
                          </Badge>
                        )}
                      </div>
                    </CardContent>

                    <CardFooter className="p-6 pt-0">
                      <Button className="w-full bg-gradient-to-r from-gray-600 to-gray-500 hover:from-gray-700 hover:to-gray-600 text-white py-3 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                        <ShoppingCart className="w-5 h-5 mr-2" />
                        Add to Cart
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-black text-white py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-gray-600 to-gray-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">MS</span>
              </div>
              <span className="text-xl font-bold">Modern Storefront</span>
            </div>
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed min-w-[400px]">
              Self-hosted with Vercel Postgres • Updates every 5 minutes (ISR)
            </p>
            <div className="flex items-center justify-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-gray-500">
                <Zap className="w-4 h-4" />
                <span className="text-sm">Next.js</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Shield className="w-4 h-4" />
                <span className="text-sm">Secure</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Star className="w-4 h-4" />
                <span className="text-sm">Modern</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
