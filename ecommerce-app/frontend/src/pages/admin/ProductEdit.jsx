import { useParams } from "react-router-dom";
import ProductForm from "../../components/ProductForm";

const ProductEdit = () => {
  const { id } = useParams();
  return (
    <div className="admin-product-edit">
      <h1>{id ? "Edit Product" : "New Product"}</h1>
      <ProductForm productId={id} redirectTo="/admin/products" allowAdminFields />
    </div>
  );
};

export default ProductEdit;