"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { request } from "@/app/lib/api";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";
import { get } from "http";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
}
interface Category {
  id: number;
  name: string;
}
export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const BASE_IMAGE_PATH = "https://dit205-midterm.melivecode.com/";

  const getProductDetail = async () => {
    try {
      const res = await request(`products/${id}`, "GET");
      if (res) setProduct(res);
    } catch (err) {
      console.error("Error fetching product detail:", err);
    } finally {
      setLoading(false);
    }
  };
  const getCategory = async (categoryId: number) => {
    const res = await request(`categories/${categoryId}`, "GET");
    if (res) setCategory(res);
    return res;
  };

  useEffect(() => {
    getProductDetail();
    if (product?.categoryId) {
      getCategory(product.categoryId);
    }
  }, [product]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <CircularProgress />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Typography variant="h6">Product not found.</Typography>
        <Button
          variant="contained"
          color="primary"
          className="mt-4"
          onClick={() => router.push("/")}
        >
          Back to Products
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-6 bg-gray-50">
      <Card className="max-w-md shadow-xl">
        <CardMedia
          component="img"
          height="300"
          image={
            product.imageUrl
              ? BASE_IMAGE_PATH + product.imageUrl
              : "/no-image.png"
          }
          alt={product.name}
        />
        <CardContent>
          <Typography variant="h5" gutterBottom>
            {product.name}
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            {product.description}
          </Typography>
          <Typography variant="h6" color="primary">
            ${product.price}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {category ? `Category: ${category.name}` : "Unknown Category"}
          </Typography>
          <div className="mt-4 flex justify-end">
            <Button
              variant="contained"
              color="primary"
              onClick={() => router.push("/")}
            >
              Back to Products
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
