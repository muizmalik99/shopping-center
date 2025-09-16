import { getProductsServer } from "@/app/api/server";
import ProductCard from "./ProductCard";
import { Product } from "@/types/types";

interface ProductsListProps {
  category?: string;
  tag?: string;
  q?: string;
  min?: number;
  max?: number;
  sortBy?: "price" | "name" | "reviews" | "id";
  view?: "grid" | "list";
}

const ProductsList = async ({
  category,
  tag,
  q,
  min,
  max,
  sortBy,
  view,
}: ProductsListProps) => {
  const products: Product[] = await getProductsServer({
    category,
    tag,
    q,
    min,
    max,
    sortBy,
  });

  const uniqueProducts: Product[] = Array.from(
    new Map(products.map((p) => [p.id, p])).values()
  );

  if (view === "list") {
    return (
      <div className="space-y-4">
        {uniqueProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-sm p-4 flex gap-4 items-start"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-28 h-28 object-cover rounded"
            />
            <div className="flex-1">
              <a
                href={`/products/${product.id}`}
                className="font-semibold text-gray-800 hover:text-yellow-600"
              >
                {product.name}
              </a>
              {product.description && (
                <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                  {product.description}
                </p>
              )}
              <div className="mt-3 flex items-center justify-between">
                <div className="text-lg font-bold text-yellow-600">
                  ${product.price}
                </div>
                <a
                  href={`/products/${product.id}`}
                  className="inline-flex items-center px-3 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
                >
                  View Details
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
      {uniqueProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductsList;
