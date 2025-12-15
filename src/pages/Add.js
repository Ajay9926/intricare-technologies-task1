import React, { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Grid,
  MenuItem
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
    ratingRate: "",
    ratingCount: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: formData.title,
      price: parseFloat(formData.price),
      description: formData.description,
      category: formData.category,
      image: formData.image,
      rating: {
        rate: parseFloat(formData.ratingRate) || 0,
        count: parseInt(formData.ratingCount) || 0
      }
    };

    let apiProduct = null;
    try {
      const res = await axios.post("https://fakestoreapi.com/products", payload);
      apiProduct = res.data;

      apiProduct.id = Date.now() + Math.floor(Math.random() * 1000);

    } catch (err) {
      console.log("API failed, adding locally.");
    }

    const localProduct = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      ...payload,
      rating: payload.rating
    };

    const finalProduct = apiProduct
      ? { ...apiProduct, rating: apiProduct.rating || payload.rating }
      : localProduct;

    const stored = JSON.parse(localStorage.getItem("newProducts")) || [];
    localStorage.setItem("newProducts", JSON.stringify([finalProduct, ...stored]));

    alert("Product added successfully!");
    navigate("/", { state: { newProduct: finalProduct } });
  };

  return (
    <Box
      sx={{
        p: 4,
        mt: 4,
        mx: "auto",
        backgroundColor: "#1e1e1e",
        color: "white",
      }}
    >
      <Typography variant="h5" gutterBottom>
        Add New Product
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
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
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 2, backgroundColor: "green", color: "white" }}
            >
              Add Product
            </Button>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Button
              type="submit"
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

export default Add;