// import { NextResponse } from "next/server";
// import { getProductsServer } from "@/lib/api/server";

// export async function GET(req: Request) {
//   const { searchParams } = new URL(req.url);

//   const products = await getProductsServer({
//     tag: searchParams.get("tag") || undefined,
//     category: searchParams.get("category") || undefined,
//     q: searchParams.get("q") || undefined,
//     min: searchParams.get("min") ? Number(searchParams.get("min")) : undefined,
//     max: searchParams.get("max") ? Number(searchParams.get("max")) : undefined,
//     sortBy: searchParams.get("sortBy") as
//       | "price"
//       | "name"
//       | "reviews"
//       | "id"
//       | undefined,
//   });

//   return NextResponse.json(products);
// }
