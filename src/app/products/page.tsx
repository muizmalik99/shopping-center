import ProductsFilter from "@/components/ProductsFilter";
import ProductsList from "@/components/ProductList";
import ProductsToolbar from "@/components/ProductsToolbar";
import { SortKey } from "@/types/types";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams:
    | Promise<{ [key: string]: string | string[] | undefined }>
    | { [key: string]: string | string[] | undefined };
}) {
  const resolvedParams =
    typeof (searchParams as any).then === "function"
      ? await (searchParams as Promise<{
          [key: string]: string | string[] | undefined;
        }>)
      : (searchParams as { [key: string]: string | string[] | undefined });

  const selectedCategory =
    typeof resolvedParams.category === "string"
      ? resolvedParams.category
      : "all";

  const priceMaxRaw =
    typeof resolvedParams.priceMax === "string"
      ? resolvedParams.priceMax
      : undefined;
  const priceMaxParsed = priceMaxRaw ? parseInt(priceMaxRaw, 10) : NaN;
  const priceMax = Number.isFinite(priceMaxParsed) ? priceMaxParsed : 1000; // UI default

  const q = typeof resolvedParams.q === "string" ? resolvedParams.q : undefined;
  const view = resolvedParams.view === "list" ? "list" : "grid";
  const tag =
    typeof resolvedParams.tag === "string" ? resolvedParams.tag : undefined;

  const heading =
    tag === "best-sellers"
      ? "Best Sellers"
      : tag === "offers"
      ? "Offers"
      : "All Products";

  const sortKey: SortKey =
    typeof resolvedParams.sortBy === "string"
      ? (resolvedParams.sortBy as SortKey)
      : "name";

  const apiSortBy: "price" | "name" | "reviews" | "id" | undefined =
    sortKey === "name"
      ? "name"
      : sortKey.startsWith("price")
      ? "price"
      : undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{heading}</h1>
          <p className="text-gray-600">
            Discover amazing products in our collection
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductsToolbar />

        {/* Fixed sidebar lives outside the flow; content wrapper shifts when open */}
        <ProductsFilter
          selectedCategory={selectedCategory}
          priceMax={priceMax}
          sortBy={sortKey}
        />

        <div id="products-content">
          <ProductsList
            category={selectedCategory}
            tag={tag}
            q={q}
            max={priceMaxRaw ? priceMax : undefined}
            sortBy={apiSortBy}
            view={view}
          />
        </div>
      </div>
    </div>
  );
}
