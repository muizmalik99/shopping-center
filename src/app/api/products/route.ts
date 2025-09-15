import { prisma } from "@/lib/prisma";
import { Product } from "@/types/types";
import { Prisma } from "@prisma/client";

export async function getProductsServer(params?: {
  tag?: string;
  category?: string;
  q?: string;
  min?: number;
  max?: number;
  sortBy?: "price" | "name" | "reviews" | "id";
}): Promise<Product[]> {
  try {
    const where: Prisma.ProductWhereInput = {};

    if (params?.category && params.category !== "all") {
      where.category = params.category;
    }

    if (params?.q) {
      where.OR = [
        { name: { contains: params.q, mode: "insensitive" } },
        { description: { contains: params.q, mode: "insensitive" } },
      ];
    }

    if (params?.min !== undefined || params?.max !== undefined) {
      where.price = {};
      if (params.min !== undefined) where.price.gte = params.min;
      if (params.max !== undefined) where.price.lte = params.max;
    }

    let orderBy: Prisma.ProductOrderByWithRelationInput = { id: "desc" };

    if (params?.tag === "best-sellers") {
      orderBy = { reviews: "desc" };
    } else if (params?.tag === "offers") {
      orderBy = { price: "asc" };
    } else if (params?.sortBy) {
      orderBy = {
        [params.sortBy]: "asc",
      } as Prisma.ProductOrderByWithRelationInput;
    }

    return await prisma.product.findMany({
      where,
      orderBy,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}
