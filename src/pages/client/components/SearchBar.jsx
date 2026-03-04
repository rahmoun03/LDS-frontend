import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const tags = [
  { label: "Design", icon: "🎨" },
  { label: "Development", icon: "⚙️" },
  { label: "Cybersecurity", icon: "🔒" },
  { label: "Data Science", icon: "📊" },
  { label: "Python", icon: "🐍" },
  { label: "TypeScript", icon: "💻" },
];

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border flex flex-col gap-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-orange-500">
          Experience the Future of Recruitment
        </h1>
        <p className="text-gray-400">Try our powered AI</p>
      </div>

      {/* Search input */}
      <div className="flex items-center border rounded-full px-4 py-2 shadow-sm">
        <input
          type="text"
          placeholder="Describe your ideal candidate"
          className="flex-1 outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={() => onSearch(query)}
          className="bg-gray-100 p-2 rounded-full hover:bg-gray-200"
        >
          <FiArrowUpRight className="text-gray-600" />
        </button>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 justify-center">
        {tags.map((tag) => (
          <button
            key={tag.label}
            className="flex items-center gap-2 border rounded-full px-3 py-1 hover:bg-gray-100 text-sm"
            onClick={() => onSearch(tag.label)}
          >
            <span>{tag.icon}</span>
            {tag.label}
          </button>
        ))}
      </div>
    </div>
  );
}
