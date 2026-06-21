import { Search, X } from "lucide-react";

interface ArticleSearchProps {
  query: string;
  onSearchChange: (val: string) => void;
}

export function ArticleSearch({ query, onSearchChange }: ArticleSearchProps) {
  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#b3b3b3]" />
      <input
        type="text"
        value={query}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Tìm kiếm bài viết..."
        className="w-full bg-[#101010] border border-[#242424] p-3 pl-10 pr-10 text-xs sm:text-sm text-[#f5f5f5] focus:outline-none focus:border-white font-sans rounded-none"
      />
      {query && (
        <button
          onClick={() => onSearchChange("")}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 text-[#b3b3b3] hover:text-[#f5f5f5] transition-colors focus:outline-none"
          title="Xóa tìm kiếm"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
