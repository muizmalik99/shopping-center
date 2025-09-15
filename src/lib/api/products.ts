// import { Product } from "@/types/types";

// export async function listProducts(params?: {
//   tag?: string;
//   category?: string;
//   q?: string;
//   min?: number;
//   max?: number;
//   sortBy?: "price" | "name" | "reviews" | "id";
// }): Promise<Product[]> {
//   const baseUrl = process.env.NEXT_PUBLIC_API_URL;
//   if (!baseUrl) throw new Error("NEXT_PUBLIC_API_URL is not defined");
// console.log("nnnnn",base)
//   const query = new URLSearchParams();
//   if (params?.tag) query.append("tag", params.tag);
//   if (params?.category) query.append("category", params.category);
//   if (params?.q) query.append("q", params.q);
//   if (params?.min !== undefined) query.append("min", params.min.toString());
//   if (params?.max !== undefined) query.append("max", params.max.toString());
//   if (params?.sortBy) query.append("sortBy", params.sortBy);

//   const url = `${baseUrl}/api/products${query.toString() ? `?${query}` : ""}`;

//   console.log("Fetching products from:", url);

//   const res = await fetch(url, { next: { revalidate: 3600 } });
//   if (!res.ok) throw new Error(`Failed to fetch products: ${res.statusText}`);

//   return res.json();
// }
