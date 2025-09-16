export async function createProduct(input: {
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  stock?: number;
}) {
  const res = await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    throw new Error("Failed to create product");
  }
  return res.json();
}


