"use client";

import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Select,
  InputLabel,
  FormControl,
  MenuItem,
  CircularProgress,
  Backdrop,
  Card,
  CardContent,
  Chip,
  Box,
  Fade,
  Zoom,
  Divider,
  TablePagination,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  Edit,
  Delete,
  Add,
  CloudUpload,
  Search,
  FilterList,
  Clear,
} from "@mui/icons-material";
import { request } from "../lib/api";

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: any;
  categoryId: number;
  category: Category;
}

const ProductPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [filter, setFilter] = useState({
    txt_search: "",
    category: "",
  });
  const [totalProducts, setTotalProducts] = useState(0);

  const [page, setPage] = useState(0);

  const [form, setForm] = useState<Omit<Product, "id" | "category">>({
    name: "",
    slug: "",
    description: "",
    price: 0,
    imageUrl: "",
    categoryId: 0,
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const BASE_IMAGE_PATH = "https://dit205-midterm.melivecode.com/";
  const rowOptions = [5, 10, 25, 50];
  const [rowsPerPage, setRowsPerPage] = useState(rowOptions[0]);

  useEffect(() => {
    getProducts();
    getCategories();
  }, [page, rowsPerPage]);
  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getProducts = async () => {
    setLoading(true);
    let queryParams = `?page=${page + 1}&limit=${rowsPerPage}&`;
    if (filter.txt_search !== "" && filter.txt_search !== null) {
      queryParams += `search=${filter.txt_search}&`;
    }
    if (filter.category !== "" && filter.category !== null) {
      queryParams += `categoryId=${filter.category}&`;
    }
    try {
      const res = await request("products" + queryParams, "GET");
      if (res) {
        setProducts(res.data);
        setTotalProducts(res.pagination.total || 0);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getCategories = async () => {
    setLoading(true);
    try {
      const res = await request("categories", "GET");
      if (res) setCategories(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (product?: Product) => {
    if (product) {
      setEditing(product);
      setForm({
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        imageUrl: product.imageUrl,
        categoryId: product.categoryId,
      });
    } else {
      setEditing(null);
      setForm({
        name: "",
        slug: "",
        description: "",
        price: 0,
        imageUrl: "",
        categoryId: 0,
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setImageFile(null);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    setLoading(true);
    try {
      await request(`products/${id}`, "DELETE");
      await getProducts();
      showSnackbar("Product deleted successfully!", "success");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("slug", form.slug);
      formData.append("description", form.description);
      formData.append("price", form.price.toString());
      formData.append("categoryId", form.categoryId.toString());
      if (imageFile && imageFile.size > 1024 * 1024 * 5) {
        alert("File size exceeds 5MB limit.");
        setSaving(false);
        return;
      }
      if (imageFile) formData.append("image", imageFile);

      if (editing) {
        await request(`products/${editing.id}`, "PUT", formData);
      } else {
        await request("products", "POST", formData);
      }

      await getProducts();
      setImageFile(null);
      setOpen(false);
      showSnackbar(
        editing
          ? "Product updated successfully!"
          : "Product added successfully!",
        "success"
      );
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };
  const handleFilter = () => {
    // alert(filter.category + filter.txt_search);
    getProducts();
  };
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "info" | "warning";
  }>({ open: false, message: "", severity: "success" });
  const showSnackbar = (
    message: string,
    severity: "success" | "error" = "success"
  ) => {
    setSnackbar({ open: true, message, severity });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8">
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      <Backdrop
        open={loading || saving}
        sx={{
          color: "#fff",
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backdropFilter: "blur(8px)",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          <CircularProgress color="inherit" size={60} thickness={4} />
          <Box sx={{ mt: 2, fontSize: "1.1rem", fontWeight: 500 }}>
            {saving ? "Saving..." : "Loading..."}
          </Box>
        </Box>
      </Backdrop>

      <Fade in={true} timeout={800}>
        <div>
          {/* Action Bar */}
          <Card
            elevation={0}
            sx={{
              mb: 4,
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<Add />}
                  onClick={() => handleOpen()}
                  sx={{
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    textTransform: "none",
                    fontSize: "1rem",
                    fontWeight: 600,
                    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                      boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                      transform: "translateY(-2px)",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  Add New Product
                </Button>

                <TextField
                  placeholder="Search products..."
                  variant="outlined"
                  size="small"
                  value={filter.txt_search}
                  onChange={(e) =>
                    setFilter({ ...filter, txt_search: e.target.value })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setFilter({ ...filter, txt_search: filter.txt_search });
                      setPage(0);
                    }
                  }}
                  InputProps={{
                    startAdornment: <Search sx={{ color: "gray", mr: 1 }} />,
                  }}
                  sx={{
                    flexGrow: 1,
                    maxWidth: 400,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                      backgroundColor: "white",
                      "&:hover fieldset": {
                        borderColor: "#667eea",
                      },
                    },
                  }}
                />

                <Divider orientation="vertical" flexItem />
                <FormControl sx={{ minWidth: 150 }}>
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={filter.category}
                    label="Category"
                    onChange={(e) =>
                      setFilter({ ...filter, category: e.target.value })
                    }
                    sx={{
                      borderRadius: 3,
                    }}
                  >
                    <MenuItem value="">All</MenuItem>
                    {categories.map((cat) => (
                      <MenuItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Button
                  variant="outlined"
                  onClick={() => {
                    // setFilter({ ...filter, txt_search: searchTerm });
                    handleFilter();
                    setPage(0);
                  }}
                  sx={{
                    borderRadius: 3,
                    px: 3,
                  }}
                >
                  Filter
                </Button>
                <Button
                  color="error"
                  variant="outlined"
                  startIcon={<Clear />}
                  onClick={() => {
                    setFilter({ ...filter, txt_search: "", category: "" });
                    setPage(0);
                  }}
                  sx={{
                    borderRadius: 3,
                  }}
                >
                  Clear
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* Table Section */}
          {!loading && (
            <Zoom in={true} timeout={600}>
              <TableContainer
                component={Paper}
                sx={{
                  borderRadius: 4,
                  overflow: "hidden",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                }}
              >
                <TablePagination
                  rowsPerPageOptions={rowOptions}
                  component="div"
                  count={totalProducts}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
                <Table sx={{ minWidth: 650 }} aria-label="product table">
                  <TableHead>
                    <TableRow
                      sx={{
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      }}
                    >
                      <TableCell
                        sx={{
                          color: "white",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                        }}
                      >
                        No
                      </TableCell>
                      <TableCell
                        sx={{
                          color: "white",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                        }}
                      >
                        Image
                      </TableCell>
                      <TableCell
                        sx={{
                          color: "white",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                        }}
                      >
                        Name
                      </TableCell>
                      <TableCell
                        sx={{
                          color: "white",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                        }}
                      >
                        Category
                      </TableCell>
                      <TableCell
                        sx={{
                          color: "white",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                        }}
                      >
                        Price
                      </TableCell>
                      <TableCell
                        sx={{
                          color: "white",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                        }}
                      >
                        Description
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{
                          color: "white",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                        }}
                      >
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {products.map((product, index) => (
                      <TableRow
                        key={product.id}
                        sx={{
                          "&:hover": {
                            backgroundColor: "rgba(102, 126, 234, 0.05)",
                            transition: "all 0.3s ease",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        <TableCell sx={{ fontWeight: 600, color: "#667eea" }}>
                          {/* {index + 1} */}
                          {page * rowsPerPage + index + 1}
                        </TableCell>
                        <TableCell>
                          <Box
                            sx={{
                              width: 70,
                              height: 70,
                              borderRadius: 3,
                              overflow: "hidden",
                              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                              transition: "transform 0.3s ease",
                              "&:hover": {
                                transform: "scale(1.1)",
                              },
                            }}
                          >
                            <img
                              src={BASE_IMAGE_PATH + product.imageUrl}
                              alt={product.imageUrl}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, fontSize: "1rem" }}>
                          {product.name}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={product.category?.name}
                            size="small"
                            sx={{
                              borderRadius: 2,
                              fontWeight: 600,
                              background:
                                "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
                              border: "none",
                            }}
                          />
                        </TableCell>
                        <TableCell
                          sx={{
                            fontWeight: 700,
                            color: "#10b981",
                            fontSize: "1.1rem",
                          }}
                        >
                          ${product?.price}
                        </TableCell>
                        <TableCell sx={{ maxWidth: 250, color: "#6b7280" }}>
                          {product.description.length > 50
                            ? product.description.substring(0, 50) + "..."
                            : product.description}
                        </TableCell>
                        <TableCell align="right">
                          <IconButton
                            onClick={() => handleOpen(product)}
                            sx={{
                              color: "#667eea",
                              "&:hover": {
                                backgroundColor: "rgba(102, 126, 234, 0.1)",
                                transform: "scale(1.1)",
                              },
                              transition: "all 0.2s ease",
                              mr: 1,
                            }}
                          >
                            <Edit />
                          </IconButton>
                          <IconButton
                            onClick={() => handleDelete(product.id)}
                            sx={{
                              color: "#ef4444",
                              "&:hover": {
                                backgroundColor: "rgba(239, 68, 68, 0.1)",
                                transform: "scale(1.1)",
                              },
                              transition: "all 0.2s ease",
                            }}
                          >
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Zoom>
          )}
        </div>
      </Fade>

      {/* Enhanced Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 4,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
            background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
          },
        }}
      >
        <DialogTitle
          sx={{
            fontSize: "1.5rem",
            fontWeight: 700,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            borderRadius: "16px 16px 0 0",
          }}
        >
          {editing ? " Edit Product" : " Create New Product"}
        </DialogTitle>
        <DialogContent
          sx={{ pt: 3, display: "flex", flexDirection: "column", gap: 2.5 }}
        >
          <TextField
            margin="dense"
            label="Product Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "&:hover fieldset": { borderColor: "#667eea" },
                "&.Mui-focused fieldset": { borderColor: "#667eea" },
              },
            }}
          />
          <TextField
            label="Slug"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "&:hover fieldset": { borderColor: "#667eea" },
                "&.Mui-focused fieldset": { borderColor: "#667eea" },
              },
            }}
          />
          <TextField
            label="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            multiline
            rows={3}
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "&:hover fieldset": { borderColor: "#667eea" },
                "&.Mui-focused fieldset": { borderColor: "#667eea" },
              },
            }}
          />
          <TextField
            label="Price"
            type="number"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: parseFloat(e.target.value) })
            }
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "&:hover fieldset": { borderColor: "#667eea" },
                "&.Mui-focused fieldset": { borderColor: "#667eea" },
              },
            }}
          />

          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              value={form.categoryId}
              label="Category"
              onChange={(e) =>
                setForm({ ...form, categoryId: Number(e.target.value) })
              }
              sx={{
                borderRadius: 2,
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#667eea",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#667eea",
                },
              }}
            >
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>
                  {cat.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            component="label"
            variant="outlined"
            startIcon={<CloudUpload />}
            sx={{
              borderRadius: 2,
              py: 1.5,
              borderColor: "#667eea",
              color: "#667eea",
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: 600,
              "&:hover": {
                borderColor: "#764ba2",
                backgroundColor: "rgba(102, 126, 234, 0.05)",
              },
            }}
          >
            {editing ? "Change Image" : "Upload Image"}
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setImageFile(e.target.files[0]);
                }
              }}
            />
          </Button>

          {(imageFile || editing?.imageUrl) && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                p: 2,
                backgroundColor: "rgba(102, 126, 234, 0.05)",
                borderRadius: 3,
              }}
            >
              <img
                src={
                  imageFile
                    ? URL.createObjectURL(imageFile)
                    : BASE_IMAGE_PATH + editing?.imageUrl
                }
                alt="Preview"
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "contain",
                  borderRadius: "12px",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
                }}
              />
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 3, gap: 1 }}>
          <Button
            onClick={handleClose}
            sx={{
              borderRadius: 2,
              px: 3,
              textTransform: "none",
              fontSize: "1rem",
              color: "#6b7280",
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={saving}
            startIcon={saving && <CircularProgress size={20} color="inherit" />}
            sx={{
              borderRadius: 2,
              px: 4,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: 600,
              boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
              "&:hover": {
                background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
              },
            }}
          >
            {editing ? "Update Product" : "Create Product"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ProductPage;
