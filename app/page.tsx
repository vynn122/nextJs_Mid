"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { request } from "./lib/api";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Menu,
} from "@mui/material";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const BASE_IMAGE_PATH = "https://dit205-midterm.melivecode.com/";

  const getProducts = async () => {
    const res = await request("products", "GET");
    if (res?.data) setProducts(res.data);
    else setProducts([]);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      {/* Product Grid */}
      <Grid container spacing={3} justifyContent="center">
        {products.length > 0 ? (
          products.map((product) => (
            <Grid
              key={product.id}
              item
              xs={12}
              sm={6}
              md={4}
              lg={2.5}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Card
                sx={{
                  width: 220,
                  borderRadius: 3,
                  boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="140"
                  image={
                    product.imageUrl
                      ? BASE_IMAGE_PATH + product.imageUrl
                      : "/no-image.png"
                  }
                  alt={product.name}
                  sx={{
                    objectFit: "cover",
                    borderTopLeftRadius: "12px",
                    borderTopRightRadius: "12px",
                  }}
                />
                <CardContent sx={{ p: 1.5 }}>
                  <Typography
                    gutterBottom
                    variant="subtitle1"
                    fontWeight={600}
                    sx={{
                      fontSize: "0.95rem",
                      lineHeight: 1.2,
                      mb: 0.5,
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {product.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      fontSize: "0.8rem",
                      height: 32,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {product.description}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    color="primary"
                    fontWeight={700}
                    sx={{ mt: 0.5, fontSize: "0.9rem" }}
                  >
                    ${product.price}
                  </Typography>
                </CardContent>
                <CardActions sx={{ p: 1.5, pt: 0 }}>
                  <Link href={`/products/${product.id}`} passHref>
                    <Button
                      size="small"
                      variant="contained"
                      sx={{
                        textTransform: "none",
                        fontSize: "0.8rem",
                        borderRadius: 2,
                        px: 1.5,
                        py: 0.3,
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                        },
                      }}
                    >
                      View
                    </Button>
                  </Link>
                </CardActions>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography variant="body1" color="text.secondary" align="center">
            No products found.
          </Typography>
        )}
      </Grid>
    </div>
  );
}
