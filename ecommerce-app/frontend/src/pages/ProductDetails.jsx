import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  fetchProductById,
  fetchProductReviews,
  submitReview,
} from "../api/services/productService";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });

  const loadData = () => {
    Promise.all([fetchProductById(id), fetchProductReviews(id)])
      .then(([p, r]) => {
        setProduct(p);
        setReviews(r);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setLoading(true);
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success("Added to cart");
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitReview(id, reviewForm);
      toast.success("Review submitted");
      setReviewForm({ rating: 5, comment: "" });
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit review");
    }
  };

  if (loading) return <Loader />;
  if (!product) return <p>Product not found.</p>;

  const price = product.discountPrice > 0 ? product.discountPrice : product.price;

  return (
    <div className="product-details">
      <div className="product-images">
        {product.images.map((img, i) => (
          <img key={i} src={img} alt={`${product.name} ${i}`} />
        ))}
      </div>

      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="rating">⭐ {product.rating.toFixed(1)} ({product.numReviews} reviews)</p>
        <p className="price">
          {product.discountPrice > 0 && <span className="strike">{product.price} tk</span>}
          <span> {price} tk</span>
        </p>
        <p>{product.description}</p>
        <p>Stock: {product.stock > 0 ? product.stock : "Out of stock"}</p>

        {product.stock > 0 && (
          <div className="add-to-cart">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
            <button onClick={handleAddToCart}>Add to Cart</button>
          </div>
        )}
      </div>

      <div className="product-reviews">
        <h2>Reviews</h2>
        {reviews.length === 0 && <p>No reviews yet.</p>}
        {reviews.map((r) => (
          <div key={r._id} className="review">
            <strong>{r.name}</strong> - ⭐ {r.rating}
            <p>{r.comment}</p>
          </div>
        ))}

        {user && (
          <form onSubmit={handleReviewSubmit} className="review-form">
            <select
              value={reviewForm.rating}
              onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>{n} stars</option>
              ))}
            </select>
            <textarea
              placeholder="Write your review..."
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              required
            />
            <button type="submit">Submit Review</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
