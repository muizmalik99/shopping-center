"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import FilterButton from "@/components/FilterButton";
import { Grid, List } from "lucide-react";

export default function ProductsToolbar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const activeView = useMemo(
    () => (searchParams.get("view") === "list" ? "list" : "grid"),
    [searchParams]
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());

    if (searchQuery.trim()) {
      params.set("q", searchQuery.trim());
    } else {
      params.delete("q");
    }
    router.push(`/products?${params.toString()}`);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      const trimmed = searchQuery.trim();
      if (trimmed) params.set("q", trimmed);
      else params.delete("q");
      router.push(`/products?${params.toString()}`);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery, searchParams, router]);

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <form onSubmit={onSubmit} className="flex-1 max-w-md w-full">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full p-2 border border-gray-300 rounded-md text-black"
          />
        </form>

        <div className="flex items-center space-x-2">
          <FilterButton />
          <button
            className={`p-2 rounded cursor-pointer ${
              activeView === "grid"
                ? "bg-yellow-100 text-yellow-600"
                : "text-gray-400"
            }`}
            aria-label="Grid view"
            onClick={() => {
              const params = new URLSearchParams(searchParams.toString());
              params.set("view", "grid");
              router.push(`/products?${params.toString()}`);
            }}
          >
            <Grid className="h-5 w-5" />
          </button>
          <button
            className={`p-2 rounded cursor-pointer ${
              activeView === "list"
                ? "bg-yellow-100 text-yellow-600"
                : "text-gray-400"
            }`}
            aria-label="List view"
            onClick={() => {
              const params = new URLSearchParams(searchParams.toString());
              params.set("view", "list");
              router.push(`/products?${params.toString()}`);
            }}
          >
            <List className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
