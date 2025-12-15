import React, { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardMedia, Typography, Button, Box } from "@mui/material";
import axios from "axios";

const DetailView = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [product, setProduct] = useState(location.state?.product || null);

  useEffect(() => {
    const fetchProductById = async () => {
      if (!product) {
        const stored = JSON.parse(localStorage.getItem("newProducts")) || [];
        const localProd = stored.find(p => p.id.toString() === id.toString());
        if (localProd) {
          setProduct(localProd);
          return;
        }

        try {
          const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
          setProduct({
            ...response.data,
            rating: response.data.rating || { rate: 0, count: 0 }
          });
        } catch (err) {
          console.error(err);
        }
      }
    };

    fetchProductById();
  }, [id, product]);

  if (!product)
    return (
      <Typography color="white" variant="h6" align="center" sx={{ mt: 5 }}>
        No product data available. Go back to list.
      </Typography>
    );

  return (
    <Box sx={{ p: 3 }}>
      <Card
        sx={{
          display: "flex",
          flexWrap: "wrap",
          backgroundColor: "#1e1e1e",
          color: "white",
          borderRadius: 3,
        }}
      >
        <CardMedia
          component="img"
          sx={{ width: { xs: "100%", sm: 300 }, objectFit: "contain", p: 2 }}
          image={product.image}
          alt={product.title}
        />

        <CardContent sx={{ flex: "1 1 400px", p: 3 }}>
          <Typography variant="h5" gutterBottom>
            {product.title}
          </Typography>
          <Typography variant="body1"><b>ID:</b> {product.id}</Typography>
          <Typography variant="body1"><b>Price:</b> ${product.price}</Typography>
          <Typography variant="body1"><b>Category:</b> {product.category}</Typography>
          <Typography variant="body1">
            <b>Rate:</b> {product.rating?.rate ?? 0} ({product.rating?.count ?? 0} reviews)
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            <b>Description:</b> {product.description}
          </Typography>

          <Button
            variant="contained"
            sx={{
              mt: 1,
              backgroundColor: "red",
              color: "white",
              "&:hover": { backgroundColor: "#e83d3dff" },
            }}
            onClick={() => navigate(-1)}
          >
            Back to List
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DetailView;