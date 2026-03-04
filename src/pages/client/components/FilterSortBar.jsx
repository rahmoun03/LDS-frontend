import { Filter, ArrowUpDown } from "lucide-react";

export default function FilterSortBar() {
  return (
    <div className="flex justify-end gap-2 my-4">
      <button className="flex items-center gap-1 border px-3 py-1 rounded-md hover:bg-gray-100">
        <Filter size={16} />
        Filter
      </button>
      <button className="flex items-center gap-1 border px-3 py-1 rounded-md hover:bg-gray-100">
        <ArrowUpDown size={16} />
        Sort
      </button>
    </div>
  );
}
