import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Box,
} from "@mui/material";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const View = ({ searchQuery }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const loadProducts = async () => {
    const response = await axios.get("https://fakestoreapi.com/products");
    let apiProducts = response.data;

    const localStored = JSON.parse(localStorage.getItem("newProducts")) || [];

    apiProducts = apiProducts.map((p) => {
      const updated = localStored.find((lp) => lp.id === p.id);
      return updated ? updated : p;
    });

    const newOnly = localStored.filter(
      (lp) => !apiProducts.some((p) => p.id === lp.id)
    );

    const allProducts = [...apiProducts, ...newOnly];
    setProducts(allProducts);
    setFilteredProducts(allProducts);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (location.state?.updated) {
      loadProducts();
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    if (!searchQuery) {
      setFilteredProducts(products);
      return;
    }
    const lowerQuery = searchQuery.toLowerCase();
    setFilteredProducts(
      products.filter(
        (p) =>
          p.id.toString().includes(lowerQuery) ||
          p.title.toLowerCase().includes(lowerQuery) ||
          p.price.toString().includes(lowerQuery) ||
          p.category.toLowerCase().includes(lowerQuery) ||
          (p.rating?.rate ?? 0).toString().includes(lowerQuery)
      )
    );
  }, [searchQuery, products]);

  const handleView = (product) =>
    navigate(`/view/${product.id}`, { state: { product } });
  const handleUpdate = (product) =>
    navigate(`/update/${product.id}`, { state: { product } });
  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setFilteredProducts((prev) => prev.filter((p) => p.id !== id));
    const stored = JSON.parse(localStorage.getItem("newProducts")) || [];
    localStorage.setItem(
      "newProducts",
      JSON.stringify(stored.filter((p) => p.id !== id))
    );
    alert("Product deleted successfully!");
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 3, background: "transparent" }}>
      <Table className="custom-table">
        <TableHead>
          <TableRow>
            <TableCell>
              <b>S.No</b>
            </TableCell>
            <TableCell>
              <b>ID</b>
            </TableCell>
            <TableCell>
              <b>Title</b>
            </TableCell>
            <TableCell>
              <b>Price</b>
            </TableCell>
            <TableCell>
              <b>Category</b>
            </TableCell>
            <TableCell>
              <b>Rate</b>
            </TableCell>
            <TableCell sx={{ textAlign: "center" }}>
              <b>Action</b>
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {filteredProducts.map((product, index) => (
            <TableRow key={product.id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{product.id}</TableCell>
              <TableCell>{product.title}</TableCell>
              <TableCell>${product.price}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell>
                {product.rating?.rate ?? "0"} ({product.rating?.count ?? "0"})
              </TableCell>

              <TableCell sx={{ textAlign: "center" }}>
                <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      background: "white",
                      color: "black",
                      "&:hover": { background: "#e6e6e6" },
                    }}
                    onClick={() => handleView(product)}
                  >
                    View
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      background: "yellow",
                      color: "black",
                      "&:hover": { background: "#e5b55dff" },
                    }}
                    onClick={() => handleUpdate(product)}
                  >
                    Update
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      background: "red",
                      color: "white",
                      "&:hover": { background: "#cc0000" },
                    }}
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </Button>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default View;