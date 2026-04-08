import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  TextField,
  Box,
  Paper
} from "@mui/material";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    price: ""
  });

  const fetchProducts = async () => {
    const res = await API.get("/product");
    setProducts(res.data);
  };

  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addProduct = async () => {
    await API.post("/product", form);
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await API.delete(`product/${id}`);
    fetchProducts();
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <Container>
      <Typography variant="h4" mt={3} mb={2}>
        Inventory Dashboard
      </Typography>

      <Box display="flex" justifyContent="flex-end" mt={2}>
        <Button variant="outlined" color="error" onClick={handleLogout}>
          Logout
        </Button>

      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6">Add Product</Typography>

        <Box display="flex" gap={2} mt={2}>
          <TextField
            label="Name"
            name="name"
            onChange={handleChange}
          />
          <TextField
            label="Quantity"
            name="quantity"
            onChange={handleChange}
          />
          <TextField
            label="Price"
            name="price"
            onChange={handleChange}
          />

          <Button variant="contained" onClick={addProduct}>
            Add
          </Button>
        </Box>
      </Paper>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.quantity}</TableCell>
                <TableCell>{p.price}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => deleteProduct(p.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}