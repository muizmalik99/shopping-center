import { notFound } from "next/navigation";
import ProductDetailClient from "./ProductDetailClient";
import { prisma } from "@/app/api/prisma";

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const idNumber = Number(params.id);
  if (Number.isNaN(idNumber)) {
    notFound();
  }

  const product = await prisma.product.findUnique({ where: { id: idNumber } });
  if (!product) notFound();
  return <ProductDetailClient product={product} />;
}

export async function generateStaticParams() {
  const products = await prisma.product.findMany({ select: { id: true } });
  return products.map((p) => ({ id: p.id.toString() }));
}

export const revalidate = 3600;
