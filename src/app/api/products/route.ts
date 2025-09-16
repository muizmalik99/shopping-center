import { prisma } from "../prisma";
import { NextResponse } from "next/server";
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
      // SQLite doesn't support case-insensitive mode in Prisma filters
      where.OR = [
        { name: { contains: params.q } },
        { description: { contains: params.q } },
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
      distinct: ["name", "image"],
    });
  } catch (error) {
    return [];
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tag = searchParams.get("tag") || undefined;
  const category = searchParams.get("category") || undefined;
  const q = searchParams.get("q") || undefined;
  const min = searchParams.get("min");
  const max = searchParams.get("max");
  const sortBy = searchParams.get("sortBy") as
    | "price"
    | "name"
    | "reviews"
    | "id"
    | undefined;

  const products = await getProductsServer({
    tag,
    category,
    q,
    min: min ? Number(min) : undefined,
    max: max ? Number(max) : undefined,
    sortBy,
  });

  return NextResponse.json(products);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, price, image, category, description } = body;

    if (!name || !price || !image || !category || !description) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const created = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        image,
        category,
        description,
        rating: 0,
        reviews: 0,
      },
    });

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/products error", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
