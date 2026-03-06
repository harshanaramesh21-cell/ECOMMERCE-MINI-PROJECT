import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";

function Orders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // ========================
  // FETCH ORDERS
  // ========================
  const fetchOrders = async () => {

    try {

      const res = await axios.get("/orders/my-orders");

      setOrders(res.data);

    } catch (error) {

      console.log(error);
      alert("Failed to load orders");

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>My Orders</h1>

      <button onClick={() => navigate("/products")}>
        Back to Products
      </button>

      <br /><br />

      {loading && <p>Loading orders...</p>}

      {!loading && orders.length === 0 && (
        <p>No orders placed yet.</p>
      )}

      {!loading && orders.map((order) => (

        <div
          key={order.order_id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            marginBottom: "20px",
            padding: "15px"
          }}
        >

          <h3>Order ID: {order.order_id}</h3>

          <h4>Status: {order.status}</h4>

          <table border="1" cellPadding="10" width="100%">

            <thead>

              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
              </tr>

            </thead>

            <tbody>

              {order.items?.map((item) => (

                <tr key={item.product_id}>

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

                  <td>{item.quantity}</td>

                  <td>₹ {item.total}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      ))}

    </div>

  );

}

export default Orders;