import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchFeaturedProducts } from "../api/services/productService";
import { fetchCategories } from "../api/services/categoryService";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchFeaturedProducts(), fetchCategories()])
      .then(([p, c]) => {
        setProducts(p);
        setCategories(c);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Everything you need, delivered to your door.</p>
      </section>

      {categories.length > 0 && (
        <div className="category-chips">
          {categories.map((c) => (
            <Link key={c._id} to={`/products?category=${c._id}`} className="category-chip">
              {c.name}
            </Link>
          ))}
        </div>
      )}

      <section>
        <h2>Featured Products</h2>
        {loading ? (
          <Loader />
        ) : (
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;