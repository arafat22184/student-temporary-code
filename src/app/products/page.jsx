import ProductCard from "@/Component/ProductCard";
import { productData } from "@/lib/data-fetch/data-fetch";

const ProductsPage = async () => {
  const data = await productData();
  console.log("data", data);

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 justify-center container mx-auto">
      {data.map((product) => (
        <ProductCard key={product.id} product={product}></ProductCard>
      ))}
    </div>
  );
};

export default ProductsPage;
