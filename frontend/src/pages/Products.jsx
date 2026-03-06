import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";

function Products() {

  const [products, setProducts] = useState([]);

  const navigate = useNavigate();

  const role = localStorage.getItem("role");


  // ========================
  // FETCH PRODUCTS
  // ========================
  const fetchProducts = async () => {

    try {

      const response = await axios.get("/products/");

      setProducts(response.data);

    } catch (error) {

      console.log(error);
      alert("Failed to fetch products");

    }

  };

  useEffect(() => {
    fetchProducts();
  }, []);


  // ========================
  // LOGOUT
  // ========================
  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/");

  };


  // ========================
  // DELETE PRODUCT (ADMIN)
  // ========================
  const handleDelete = async (id) => {

    try {

      await axios.delete(`/products/${id}`);

      fetchProducts();

    } catch {

      alert("Delete failed");

    }

  };


  // ========================
  // ADD TO CART (USER)
  // ========================
  const handleAddToCart = async (productId) => {

    try {

      await axios.post(`/cart/add/${productId}`);

      alert("Added to cart");

    } catch (error) {

      console.log(error);
      alert("Failed to add to cart");

    }

  };


  return (

    <div style={{ padding: "20px" }}>

      <h1>Products</h1>

      {role === "admin" && (
        <button onClick={() => navigate("/add-product")}>
          Add Product
        </button>
      )}

      {role === "user" && (
  <>
    <button
      onClick={() => navigate("/cart")}
      style={{ marginLeft: "10px" }}
    >
      Go to Cart
    </button>

    <button
      onClick={() => navigate("/orders")}
      style={{ marginLeft: "10px" }}
    >
      My Orders
    </button>
  </>
)}

      <button
        onClick={handleLogout}
        style={{ marginLeft: "10px" }}
      >
        Logout
      </button>

      <br /><br />

      {products.length === 0 && (
        <p>No products available</p>
      )}

      {products.length > 0 && (

        <table border="1" cellPadding="10">

          <thead>

            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {products.map((product) => (

              <tr key={product.id}>

                <td>{product.id}</td>

<td>
  <img
    src={product.image_url}
    alt={product.name}
    width="80"
  />
</td>

                <td>{product.name}</td>

                <td>₹ {product.price}</td>

                <td>

                  {role === "admin" && (
                    <>
                      <button
                        onClick={() =>
                          navigate(`/edit-product/${product.id}`)
                        }
                      >
                        Edit
                      </button>



                      

                      <button
                        onClick={() =>
                          handleDelete(product.id)
                        }
                        style={{ marginLeft: "5px" }}
                      >
                        Delete
                      </button>
                    </>
                  )}

                  {role === "user" && (
                    <button
                      onClick={() =>
                        handleAddToCart(product.id)
                      }
                    >
                      Add to Cart
                    </button>
                  )}

                  {role === "admin" && (
  <button
    onClick={() => navigate("/admin-orders")}
    style={{ marginLeft: "10px" }}
  >
    Manage Orders
  </button>
)}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>

  );

}

export default Products;