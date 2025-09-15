import { getProductsServer } from "@/app/api/products/route";
import ProductCard from "./ProductCard";
import { Product } from "@/types/types";

interface ProductsListProps {
  category?: string;
  tag?: string;
  q?: string;
  min?: number;
  max?: number;
  sortBy?: "price" | "name" | "reviews" | "id";
}

const ProductsList = async ({
  category,
  tag,
  q,
  min,
  max,
  sortBy,
}: ProductsListProps) => {
  const products: Product[] = await getProductsServer({
    category,
    tag,
    q,
    min,
    max,
    sortBy,
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 ">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductsList;
