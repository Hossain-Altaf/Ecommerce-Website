import { useParams } from "react-router-dom";
import ProductForm from "../../components/ProductForm";

const SellerProductEdit = () => {
  const { id } = useParams();
  return (
    <div className="admin-product-edit">
      <h1>{id ? "Edit Product" : "Add New Product"}</h1>
      <ProductForm productId={id} redirectTo="/seller/products" />
    </div>
  );
};

export default SellerProductEdit;