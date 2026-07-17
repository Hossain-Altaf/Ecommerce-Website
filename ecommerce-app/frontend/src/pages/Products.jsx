import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api/services/productService";
import { fetchCategories } from "../api/services/categoryService";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState({ products: [], page: 1, pages: 1 });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const keyword = searchParams.get("keyword") || "";
  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "";
  const page = searchParams.get("page") || "1";

  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchProducts({ keyword, category, sort, page })
      .then(setData)
      .finally(() => setLoading(false));
  }, [keyword, category, sort, page]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set("page", "1");
    setSearchParams(next);
  };

  return (
    <div className="products-page">
      <aside className="filters">
        <input
          type="text"
          placeholder="Search products..."
          defaultValue={keyword}
          onKeyDown={(e) => e.key === "Enter" && updateParam("keyword", e.target.value)}
        />

        <select value={category} onChange={(e) => updateParam("category", e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>

        <select value={sort} onChange={(e) => updateParam("sort", e.target.value)}>
          <option value="">Sort by</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </aside>

      <section className="products-list">
        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="product-grid">
              {data.products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>

            <div className="pagination">
              {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  className={p === Number(page) ? "active" : ""}
                  onClick={() => setSearchParams({ ...Object.fromEntries(searchParams), page: p })}
                >
                  {p}
                </button>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default Products;
