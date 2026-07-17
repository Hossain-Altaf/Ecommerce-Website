import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  fetchProductById,
  createProduct,
  updateProduct,
} from "../api/services/productService";
import { fetchCategories } from "../api/services/categoryService";

const emptyForm = {
  name: "",
  description: "",
  brand: "",
  category: "",
  price: "",
  discountPrice: "",
  stock: "",
  sku: "",
  isFeatured: false,
  isActive: true,
};

// `productId` omitted => create mode. `redirectTo` is where to navigate after save.
// `allowAdminFields` shows isFeatured/isActive toggles (admin only).
const ProductForm = ({ productId, redirectTo, allowAdminFields = false }) => {
  const isEdit = Boolean(productId);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [attributes, setAttributes] = useState([]); // [{ key, value }]
  const [existingImages, setExistingImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCategories().then(setCategories);
    if (isEdit) {
      fetchProductById(productId).then((p) => {
        setForm({
          name: p.name,
          description: p.description,
          brand: p.brand || "",
          category: p.category._id,
          price: p.price,
          discountPrice: p.discountPrice || "",
          stock: p.stock,
          sku: p.sku,
          isFeatured: p.isFeatured,
          isActive: p.isActive,
        });
        setAttributes(p.attributes || []);
        setExistingImages(p.images || []);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  const addAttributeRow = () => setAttributes([...attributes, { key: "", value: "" }]);
  const updateAttributeRow = (idx, field, value) => {
    const next = [...attributes];
    next[idx][field] = value;
    setAttributes(next);
  };
  const removeAttributeRow = (idx) => setAttributes(attributes.filter((_, i) => i !== idx));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    formData.append("attributes", JSON.stringify(attributes.filter((a) => a.key && a.value)));
    files.forEach((file) => formData.append("images", file));

    try {
      if (isEdit) {
        await updateProduct(productId, formData);
        toast.success("Product updated");
      } else {
        await createProduct(formData);
        toast.success("Product created");
      }
      navigate(redirectTo);
    } catch (err) {
      toast.error(err.response?.data?.message || "Save failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <input
        placeholder="Product name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        required
      />
      <input
        placeholder="Brand"
        value={form.brand}
        onChange={(e) => setForm({ ...form, brand: e.target.value })}
      />

      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        required
      >
        <option value="">Select category</option>
        {categories.map((c) => (
          <option key={c._id} value={c._id}>{c.name}</option>
        ))}
      </select>

      <div className="form-row">
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
          min="0"
        />
        <input
          type="number"
          placeholder="Discount price (optional)"
          value={form.discountPrice}
          onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
          min="0"
        />
      </div>

      <div className="form-row">
        <input
          type="number"
          placeholder="Stock quantity"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          required
          min="0"
        />
        <input
          placeholder="SKU"
          value={form.sku}
          onChange={(e) => setForm({ ...form, sku: e.target.value })}
          required
        />
      </div>

      <div className="attributes-section">
        <div className="header-row">
          <label>Variants / Attributes (e.g. Size: XL, Color: Red)</label>
          <button type="button" onClick={addAttributeRow}>+ Add Attribute</button>
        </div>
        {attributes.map((attr, idx) => (
          <div key={idx} className="attribute-row">
            <input
              placeholder="Key (e.g. Size)"
              value={attr.key}
              onChange={(e) => updateAttributeRow(idx, "key", e.target.value)}
            />
            <input
              placeholder="Value (e.g. XL)"
              value={attr.value}
              onChange={(e) => updateAttributeRow(idx, "value", e.target.value)}
            />
            <button type="button" onClick={() => removeAttributeRow(idx)}>Remove</button>
          </div>
        ))}
      </div>

      {existingImages.length > 0 && (
        <div className="existing-images">
          {existingImages.map((img, i) => (
            <img key={i} src={img} alt={`current ${i}`} />
          ))}
        </div>
      )}

      <label>{isEdit ? "Add more images (optional)" : "Product images"}</label>
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => setFiles(Array.from(e.target.files))}
      />

      {allowAdminFields && (
        <div className="admin-toggles">
          <label>
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
            />
            Featured on homepage
          </label>
          <label>
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            />
            Active / visible to customers
          </label>
        </div>
      )}

      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Save Product"}
      </button>
    </form>
  );
};

export default ProductForm;