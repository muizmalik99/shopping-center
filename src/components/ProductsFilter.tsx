"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { memo, useState } from "react";
import { Filter, Search } from "lucide-react";
import { SortKey } from "@/types/types";

const ProductsFilter = ({
  selectedCategory,
  priceMax,
  sortBy,
}: {
  selectedCategory: string;
  priceMax: number;
  sortBy: SortKey;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.push(`/products?${params.toString()}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParams("q", searchQuery);
  };

  return (
    <>
      <button
        className="flex items-center px-4 py-2 mb-4 rounded-md border border-gray-300 bg-white text-gray-700"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Filter className="h-5 w-5 mr-2" /> Filters
      </button>

      <div
        className={`bg-white rounded-lg shadow-sm p-6 lg:sticky lg:top-24 transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-black"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </form>

        <div className="mb-6">
          <h4 className="font-medium text-black mb-3">Category</h4>
          <div className="space-y-2">
            {["all", "fashion", "electronic", "jewellery"].map((category) => (
              <label key={category} className="flex items-center">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={(e) => updateParams("category", e.target.value)}
                  className="mr-2"
                />
                <span className="capitalize text-black">{category}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="1000"
              value={priceMax}
              onChange={(e) => updateParams("priceMax", e.target.value)}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-600">
              <span>$0</span>
              <span>${priceMax}</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-medium text-gray-700 mb-3">Sort By</h4>
          <select
            value={sortBy}
            onChange={(e) => updateParams("sortBy", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-black"
          >
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>
    </>
  );
};

export default memo(ProductsFilter);
