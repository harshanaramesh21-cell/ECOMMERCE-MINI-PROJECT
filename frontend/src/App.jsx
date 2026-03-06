import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./pages/Login";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import AdminOrders from "./pages/AdminOrders";
function App() {

  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);
  }, []);

  return (
    <Router>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/products"
          element={token ? <Products /> : <Navigate to="/login" />}
        />

        <Route
          path="/add-product"
          element={token ? <AddProduct /> : <Navigate to="/login" />}
        />

        <Route
          path="/edit-product/:id"
          element={token ? <EditProduct /> : <Navigate to="/login" />}
        />

        <Route
          path="/cart"
          element={token ? <Cart /> : <Navigate to="/login" />}
        />

        <Route
  path="/orders"
  element={token ? <Orders /> : <Navigate to="/login" />}
/>
<Route
  path="/admin-orders"
  element={token ? <AdminOrders /> : <Navigate to="/login" />}
/>

      </Routes>

    </Router>
  );
}

export default App;