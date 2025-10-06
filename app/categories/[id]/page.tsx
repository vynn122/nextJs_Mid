"use client";
import React, { useEffect, useState } from "react";
import { ShoppingCart, Heart, Star, ArrowLeft, Search } from "lucide-react";
import { request } from "../../lib/api";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: string;
  imageUrl: string;
  categoryId: number;
  createdAt: string;
  updatedAt: string;
}

interface CategoryData {
  id: number;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  products: Product[];
}

const CategoryView = () => {
  const { id } = useParams();

  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);
  const [favorites, setFavorites] = useState(new Set<number>());
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  useEffect(() => {
    getCategoryData();
  }, []);

  const getCategoryData = async () => {
    setIsLoading(true);
    try {
      const res = await request(`categories/${id}`, "GET");
      if (res) {
        setCategoryData(res);
      }
    } catch (error) {
      console.error("Error fetching category:", error);
    } finally {
      setIsLoading(false);
    }
  };

  //   const toggleFavorite = (id: number) => {
  //     setFavorites((prev) => {
  //       const newFavorites = new Set(prev);
  //       if (newFavorites.has(id)) {
  //         newFavorites.delete(id);
  //       } else {
  //         newFavorites.add(id);
  //       }
  //       return newFavorites;
  //     });
  //   };
  const BASE_IMAGE_PATH = "https://dit205-midterm.melivecode.com/";

  const filteredProducts =
    categoryData?.products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="animate-pulse">
            <div className="h-10 bg-gray-200 rounded-lg w-48 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden"
                >
                  <div className="aspect-square bg-gray-200"></div>
                  <div className="p-6">
                    <div className="h-6 bg-gray-200 rounded mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
                    <div className="h-10 bg-gray-200 rounded-xl"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!categoryData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-2">
            Category not found
          </h2>
          <Link href="/categories">
            <button className="text-indigo-600 hover:text-indigo-700 font-semibold">
              Back to Categories
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/categories">
              <button className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-semibold">Back to Categories</span>
              </button>
            </Link>
            {/* <div className="flex items-center gap-3">
              <button className="p-2.5 hover:bg-gray-100 rounded-full transition-colors relative">
                <Heart className="w-6 h-6 text-gray-600" />
                {favorites.size > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {favorites.size}
                  </span>
                )}
              </button>
              <button className="p-2.5 hover:bg-gray-100 rounded-full transition-colors">
                <ShoppingCart className="w-6 h-6 text-gray-600" />
              </button>
            </div> */}
          </div>
        </div>
      </div>

      {/* Category Header */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
              <span className="text-3xl font-bold text-white">
                {categoryData.name.charAt(0)}
              </span>
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {categoryData.name}
              </h1>
              <p className="text-gray-600 mt-1">
                {categoryData.products.length}{" "}
                {categoryData.products.length === 1 ? "product" : "products"}{" "}
                available
              </p>
            </div>
          </div>

          {/* Search Bar */}
          {categoryData.products.length > 0 && (
            <div className="max-w-xl">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
                  <div className="flex items-center px-4 py-3">
                    <Search className="w-5 h-5 text-gray-400 mr-3" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="flex-1 outline-none text-gray-700 placeholder-gray-400"
                    />
                    {searchTerm && (
                      <button
                        onClick={() => setSearchTerm("")}
                        className="text-gray-400 hover:text-gray-600 text-sm px-3 py-1 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Product Image */}
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  <img
                    src={`${BASE_IMAGE_PATH}${product.imageUrl}`}
                    alt={product.name}
                    className="object-cover w-full h-full"
                  />
                </div>
                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < 4
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-sm text-gray-500 ml-2">(4.0)</span>
                  </div>

                  {/* Price and Action */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        ${product.price}
                      </span>
                    </div>
                    {/* <button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg text-white px-5 py-2.5 rounded-xl font-semibold transition-all transform hover:scale-105 flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">
              {searchTerm ? "No products found" : "No products available"}
            </h3>
            <p className="text-gray-500">
              {searchTerm
                ? "Try adjusting your search terms"
                : "This category doesn't have any products yet"}
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="mt-4 text-indigo-600 hover:text-indigo-700 font-semibold"
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryView;
