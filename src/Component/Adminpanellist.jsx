import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Adminpanellist.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const getProducts = async () => {
    try {
      const res = await axios.get("https://e-commerce-backend-x40i.onrender.com/getProduct");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await axios.delete(`https://e-commerce-backend-x40i.onrender.com/admin/delete/${id}`);
      alert("🗑️ Product Deleted");
      getProducts();
    }
  };
 const handleEdit = (product) => {
    navigate("/admin")
    setForm(product);
    setEditId(product._id);

  };
  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📦 Product List</h2>
        <button
          className="btn btn-secondary toggle-btn"
          onClick={() => navigate("/admin")}
        >
          ➕ Add New Product
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Subcategory</th>
              <th>Price</th>
              <th>Rating</th>
              <th>Review</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((item) => (
                <tr key={item._id}>
                  <td>
                    <img
                      src={item.img}
                      alt={item.name}
                      width="60"
                      height="60"
                      style={{ objectFit: "cover", borderRadius: "8px" }}
                    />
                  </td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.subcategory}</td>
                  <td>₹{item.price}</td>
                  <td>{item.rating}</td>
                  <td>{item.review}</td>
                  <td>
                    <button
                      onClick={() => handleEdit(item)}
                      className="btn btn-sm btn-warning me-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-3">
                  No Products Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;
