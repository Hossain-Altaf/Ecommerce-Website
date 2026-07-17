import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { fetchMyProducts, deleteProduct } from "../../api/services/productService";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/Loader";

const SellerProductList = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = () => {
    setLoading(true);
    fetchMyProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  };

  useEffect(loadProducts, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      toast.success("Product deleted");
      loadProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="admin-product-list">
      <div className="header-row">
        <h1>{user?.shopName || "My"} Products</h1>
        <Link to="/seller/products/new" className="btn-primary">+ Add Product</Link>
      </div>

      {products.length === 0 && <p>You haven't listed any products yet.</p>}

      <table>
        <thead>
          <tr><th>Name</th><th>Price</th><th>Stock</th><th>Rating</th><th></th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.price} tk</td>
              <td>{p.stock}</td>
              <td>{p.rating.toFixed(1)}</td>
              <td>
                <Link to={`/seller/products/${p._id}/edit`}>Edit</Link>
                <button onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SellerProductList;