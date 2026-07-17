import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const price = product.discountPrice > 0 ? product.discountPrice : product.price;

  return (
    <Link to={`/products/${product.slug || product._id}`} className="product-card">
      <img src={product.images?.[0]} alt={product.name} />
      <h3>{product.name}</h3>
      <div className="product-price">
        {product.discountPrice > 0 && <span className="strike">{product.price} tk</span>}
        <span>{price} tk</span>
      </div>
      <div className="product-rating">⭐ {product.rating?.toFixed(1) || "0.0"} ({product.numReviews})</div>
      {product.stock === 0 && <span className="out-of-stock">Out of stock</span>}
    </Link>
  );
};

export default ProductCard;
