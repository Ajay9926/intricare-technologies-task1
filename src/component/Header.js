import { AppBar, Toolbar, Button, Box, Typography, TextField } from "@mui/material";
import { NavLink, useLocation } from "react-router-dom";

function Header({ onSearch }) {
  const location = useLocation();

  return (
    <AppBar
      position="static"
      sx={{
        background: "transparent",
        boxShadow: "none",
        borderBottom: "1px solid white",
      }}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Intricare Technologies Task 1
        </Typography>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <TextField
            size="small"
            placeholder="Search..."
            onChange={(e) => onSearch(e.target.value)}
            sx={{
              borderRadius: 1,
              border: "1px solid white",
              input: { color: "white" },
            }}
          />

          <NavLink to="/" className="nav-link">
            <Button color="inherit">Show All Products</Button>
          </NavLink>

          <NavLink to="/add" className="nav-link">
            <Button color="inherit">Add Product</Button>
          </NavLink>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
