"use client";

import { Filter } from "lucide-react";

export default function FilterButton() {
  return (
    <button
      className="flex items-center px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-700"
      onClick={() => {
        window.dispatchEvent(new Event("toggle-filters"));
      }}
    >
      <Filter className="h-5 w-5 mr-2" /> Filters
    </button>
  );
}


