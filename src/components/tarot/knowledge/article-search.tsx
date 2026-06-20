import { Search, X } from "lucide-react";

interface ArticleSearchProps {
  query: string;
  onSearchChange: (val: string) => void;
}

export function ArticleSearch({ query, onSearchChange }: ArticleSearchProps) {
  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-tarot-text-muted" />
      <input
        type="text"
        value={query}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Tìm kiếm bài viết..."
        className="w-full bg-[#111018] border border-tarot-border p-3 pl-10 pr-10 text-xs sm:text-sm text-tarot-text focus:outline-none focus:border-tarot-primary font-sans rounded-none"
      />
      {query && (
        <button
          onClick={() => onSearchChange("")}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 text-tarot-text-muted hover:text-tarot-text transition-colors focus:outline-none"
          title="Xóa tìm kiếm"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
