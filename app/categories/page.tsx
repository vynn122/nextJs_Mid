"use client";
import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { request } from "../lib/api";
import { Button, Typography } from "@mui/material";
import Link from "next/link";

interface Category {
  id: number;
  name: string;
  slug: string;
  _count: {
    products: number;
  };
  products: any[];
}

const CategoryPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [filter, setFilter] = useState({ slug: "" });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async (slug: string = "") => {
    setIsLoading(true);
    // let queryParams = "";
    // if (filter.slug !== "" && filter.slug !== null) {
    //   queryParams += "/slug/" + filter.slug;
    // }
    let queryParams = "";
    if (slug) {
      queryParams = "/slug/" + slug;
    }

    try {
      const res = await request("categories" + queryParams, "GET");
      if (!res || (typeof res === "object" && !res.id && !Array.isArray(res))) {
        setCategories([]);
        return;
      }
      if (res) {
        if (Array.isArray(res)) {
          setCategories(res);
        } else if (typeof res === "object" && res !== null) {
          const normalized = {
            ...res,
            _count: { products: res.products?.length || 0 },
          };
          setCategories([normalized]);
        } else {
          setCategories([]);
        }
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      setCategories([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilter = () => {
    getCategories(filter.slug);
  };
  const handleClear = () => {
    setFilter({ ...filter, slug: "" });
    getCategories();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
              Explore Categories
            </h1>
            <p className="text-gray-600 text-lg">
              Discover products across {categories.length} amazing categories
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                <div className="flex items-center px-5 py-4">
                  <Search className="w-5 h-5 text-gray-400 mr-3" />
                  <input
                    type="text"
                    placeholder="Search categories by name or slug..."
                    value={filter.slug}
                    onChange={(e) =>
                      setFilter({ ...filter, slug: e.target.value })
                    }
                    onKeyDown={(e) => e.key === "Enter" && handleFilter()}
                    className="flex-1 outline-none text-gray-700 placeholder-gray-400 text-lg"
                  />
                  {filter.slug && (
                    <button
                      onClick={handleClear}
                      className="text-gray-400 hover:text-gray-600 px-3 py-1 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    onClick={handleFilter}
                    className="ml-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-lg animate-pulse"
              >
                <div className="h-6 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-6"></div>
                <div className="h-10 bg-gray-200 rounded-xl"></div>
              </div>
            ))}
          </div>
        ) : categories.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div
                key={category.id}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100 hover:border-indigo-200 cursor-pointer"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-bold text-white">
                    {category.name.charAt(0)}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                  {category.name}
                </h2>
                <p className="text-sm text-gray-500 mb-4 font-mono bg-gray-50 px-3 py-1 rounded-lg inline-block">
                  {category.slug}
                </p>
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 text-sm">Products</span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      {category._count.products}
                    </span>
                  </div>
                  <Link href={`/categories/${category.id}`}>
                    <button className="w-full mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 rounded-xl font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:shadow-lg">
                      View Products
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <Typography variant="h6" className="text-gray-700 mb-4">
              Category not found.
            </Typography>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
