import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";

function Cart() {

  const [cartItems, setCartItems] = useState([]);

  const navigate = useNavigate();

  // ========================
  // FETCH CART
  // ========================
  const fetchCart = async () => {

    try {

      const response = await axios.get("/cart/");

      setCartItems(response.data);

    } catch (error) {

      console.log(error);
      alert("Failed to load cart");

    }

  };

  useEffect(() => {
    fetchCart();
  }, []);


  // ========================
  // INCREASE QUANTITY
  // ========================
  const increaseQty = async (item) => {

    try {

      await axios.put(`/cart/update/${item.cart_id}`, {
        quantity: item.quantity + 1
      });

      fetchCart();

    } catch {

      alert("Failed to update quantity");

    }

  };


  // ========================
  // DECREASE QUANTITY
  // ========================
  const decreaseQty = async (item) => {

    if (item.quantity === 1) return;

    try {

      await axios.put(`/cart/update/${item.cart_id}`, {
        quantity: item.quantity - 1
      });

      fetchCart();

    } catch {

      alert("Failed to update quantity");

    }

  };


  // ========================
  // REMOVE ITEM
  // ========================
  const removeItem = async (id) => {

    try {

      await axios.delete(`/cart/remove/${id}`);

      fetchCart();

    } catch {

      alert("Failed to remove item");

    }

  };


  // ========================
  // TOTAL PRICE
  // ========================
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.total,
    0
  );


  // ========================
  // PLACE ORDER
  // ========================
  const placeOrder = async () => {

    try {

      await axios.post("/orders/");

      alert("Order placed successfully");

      navigate("/orders");

    } catch (error) {

      console.log(error);
      alert("Failed to place order");

    }

  };


  return (

    <div style={{ padding: "20px" }}>

      <h1>My Cart</h1>

      <button onClick={() => navigate("/products")}>
        Back to Products
      </button>

      <br /><br />

      {cartItems.length === 0 && (
        <p>Your cart is empty</p>
      )}

      {cartItems.length > 0 && (

        <>
          <table border="1" cellPadding="10">

            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {cartItems.map((item) => (

                <tr key={item.cart_id}>

                  <td>
                    <img
                      src={item.image_url}
                      alt={item.name}
                      width="80"
                    />
                    <br />
                    {item.name}
                  </td>

                  <td>₹ {item.price}</td>

                  <td>
                    <button onClick={() => decreaseQty(item)}>
                      -
                    </button>

                    {" "}
                    {item.quantity}
                    {" "}

                    <button onClick={() => increaseQty(item)}>
                      +
                    </button>
                  </td>

                  <td>₹ {item.total}</td>

                  <td>
                    <button
                      onClick={() => removeItem(item.cart_id)}
                    >
                      Remove
                    </button>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          <br />

          <h2>Total Price: ₹ {totalPrice}</h2>

          <button onClick={placeOrder}>
            Place Order
          </button>

        </>

      )}

    </div>

  );

}

export default Cart;