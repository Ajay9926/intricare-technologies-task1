import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Grid,
  MenuItem
} from "@mui/material";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const Update = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const product = location.state?.product;

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
    ratingRate: "",
    ratingCount: ""
  });

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image,
        ratingRate: product.rating?.rate || "",
        ratingCount: product.rating?.count || ""
      });
    }
  }, [product]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    let stored = JSON.parse(localStorage.getItem("newProducts")) || [];

    const updatedProduct = {
      ...product,
      title: formData.title,
      price: parseFloat(formData.price),
      description: formData.description,
      category: formData.category,
      image: formData.image,
      rating: {
        rate: parseFloat(formData.ratingRate),
        count: parseInt(formData.ratingCount)
      }
    };

    const exists = stored.find((p) => p.id === product.id);
    if (exists) {
      stored = stored.map((p) => (p.id === product.id ? updatedProduct : p));
    } else {
      stored.push(updatedProduct);
    }

    localStorage.setItem("newProducts", JSON.stringify(stored));

    alert("Product updated successfully!");
    navigate("/", { state: { updated: true } });
  };

  return (
    <Box sx={{ p: 4, mt: 4, mx: "auto", backgroundColor: "#1e1e1e", color: "white" }}>
      <Typography variant="h5" gutterBottom>
        Update Product
      </Typography>

      <Box component="form" onSubmit={handleUpdate} sx={{ mt: 2 }}>
        <Grid container spacing={2}>

          <Grid size={{ xs: 6 }}>
            <TextField
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              fullWidth
              required
              InputLabelProps={{ style: { color: "white" } }}
              InputProps={{ style: { color: "white" } }}
            />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <TextField
              label="Price"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              fullWidth
              required
              InputLabelProps={{ style: { color: "white" } }}
              InputProps={{ style: { color: "white" } }}
            />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <TextField
              label="Rating Rate"
              name="ratingRate"
              type="number"
              value={formData.ratingRate}
              onChange={handleChange}
              fullWidth
              required
              InputLabelProps={{ style: { color: "white" } }}
              InputProps={{ style: { color: "white" } }}
            />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <TextField
              label="Rating Count"
              name="ratingCount"
              type="number"
              value={formData.ratingCount}
              onChange={handleChange}
              fullWidth
              required
              InputLabelProps={{ style: { color: "white" } }}
              InputProps={{ style: { color: "white" } }}
            />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <TextField
              label="Category"
              name="category"
              select
              value={formData.category}
              onChange={handleChange}
              fullWidth
              required
              InputLabelProps={{ style: { color: "white" } }}
              InputProps={{ style: { color: "white" } }}
            >
              <MenuItem value="men's clothing">men's clothing</MenuItem>
              <MenuItem value="women's clothing">women's clothing</MenuItem>
              <MenuItem value="jewelery">jewelery</MenuItem>
              <MenuItem value="electronics">electronics</MenuItem>
            </TextField>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <TextField
              label="Image URL"
              name="image"
              value={formData.image}
              onChange={handleChange}
              fullWidth
              required
              InputLabelProps={{ style: { color: "white" } }}
              InputProps={{ style: { color: "white" } }}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              label="Description"
              name="description"
              multiline
              rows={4}
              value={formData.description}
              onChange={handleChange}
              fullWidth
              required
              InputLabelProps={{ style: { color: "white" } }}
              InputProps={{ style: { color: "white" } }}
            />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 2, backgroundColor: "green", color: "white" }}>
              Update Product
            </Button>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2, backgroundColor: "red", color: "white" }}
              onClick={() => navigate("/")}
            >
              Back
            </Button>
          </Grid>

        </Grid>
      </Box>
    </Box>
  );
};

export default Update;