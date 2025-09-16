"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { memo, useEffect, useState } from "react";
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
  const [priceLocal, setPriceLocal] = useState<number>(priceMax);
  const [localCategory, setLocalCategory] = useState<string>(selectedCategory);
  const [localSortBy, setLocalSortBy] = useState<SortKey>(sortBy);

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", localCategory);
    params.set("sortBy", localSortBy);
    params.set("priceMax", String(priceLocal));
    router.push(`/products?${params.toString()}`);
    setIsOpen(false);
  };

  useEffect(() => {
    const onToggle = () => setIsOpen((prev) => !prev);
    window.addEventListener("toggle-filters", onToggle as EventListener);
    return () =>
      window.removeEventListener("toggle-filters", onToggle as EventListener);
  }, []);

  useEffect(() => {
    setLocalCategory(selectedCategory);
  }, [selectedCategory]);
  useEffect(() => {
    setLocalSortBy(sortBy);
  }, [sortBy]);
  useEffect(() => {
    setPriceLocal(priceMax);
  }, [priceMax]);

  return (
    <>
      <div
        className={`fixed left-0 top-0 h-full w-72 max-w-full bg-white shadow-xl p-6 transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-black">Filters</h3>
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={() => setIsOpen(false)}
            aria-label="Close filters"
          >
            ✕
          </button>
        </div>

        <div className="mb-6">
          <h4 className="font-medium text-black mb-3">Category</h4>
          <div className="space-y-2">
            {["all", "fashion", "electronic", "jewellery"].map((category) => (
              <label key={category} className="flex items-center">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={localCategory === category}
                  onChange={(e) => setLocalCategory(e.target.value)}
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
              value={priceLocal}
              onChange={(e) => {
                const v = Number(e.target.value);
                setPriceLocal(v);
              }}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-600">
              <span>$0</span>
              <span>${priceLocal}</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-medium text-gray-700 mb-3">Sort By</h4>
          <select
            value={localSortBy}
            onChange={(e) => setLocalSortBy(e.target.value as SortKey)}
            className="w-full p-2 border border-gray-300 rounded-md text-black"
          >
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={applyFilters}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-md"
          >
            Apply
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-md bg-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </>
  );
};

export default memo(ProductsFilter);
