import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image_url, setImageUrl] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");

  const token = localStorage.getItem("token");

  // Load product
  useEffect(() => {

    axios.get(`http://127.0.0.1:8000/products/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then((response) => {

      setName(response.data.name);
      setDescription(response.data.description);
      setPrice(response.data.price);
      setImageUrl(response.data.image_url);
      setCategory(response.data.category);
      setStock(response.data.stock);

    })
    .catch((error) => {

      console.error(error);
      alert("Failed to load product");

    });

  }, [id, token]);



  // Update product
  const handleUpdate = async (e) => {

    e.preventDefault();

    try {

      await axios.put(
        `http://127.0.0.1:8000/products/${id}`,
        {
          name: name,
          description: description,
          price: parseFloat(price),
          image_url: image_url,
          category: category,
          stock: parseInt(stock)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Product Updated Successfully");
      navigate("/products");

    } catch (error) {

      console.error(error);
      alert("Failed to update product");

    }

  };


  return (

    <div>

      <h1>Edit Product</h1>

      <form onSubmit={handleUpdate}>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          value={image_url}
          onChange={(e) => setImageUrl(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          Update Product
        </button>

        <button
          type="button"
          onClick={() => navigate("/products")}
        >
          Cancel
        </button>

      </form>

    </div>

  );

}

export default EditProduct;