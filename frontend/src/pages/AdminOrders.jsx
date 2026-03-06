import { useEffect, useState } from "react";
import axios from "../api/axios";

function AdminOrders() {

  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {

    const res = await axios.get("/orders/admin/all");

    setOrders(res.data);

  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {

    await axios.put(`/orders/admin/status/${id}?status=${status}`);

    fetchOrders();

  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>Manage Orders</h1>

      <table border="1" cellPadding="10">

        <thead>

          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {orders.map(order => (

            <tr key={order.order_id}>

              <td>{order.order_id}</td>

              <td>{order.product}</td>

              <td>₹ {order.price}</td>

              <td>{order.quantity}</td>

              <td>{order.status}</td>

              <td>

                <button
                  onClick={() =>
                    updateStatus(order.order_id,"Approved")
                  }
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    updateStatus(order.order_id,"Rejected")
                  }
                >
                  Reject
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default AdminOrders;