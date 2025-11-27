import Products from "@/features/products/components/Products";
import axios from "axios";

const getProducts = async () => {
  const response = await axios.get(`https://dummyjson.com/products/category/vehicle`);
  const product = await response.data.products;
  return product;
};

const ProductsPage = async () => {
  const products = await getProducts();
  return (
    <>
        <Products products={products} />
    </>
  );
};

export default ProductsPage;