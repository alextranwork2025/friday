import { cn } from "@/lib/utils";

interface ArticleFiltersProps {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export function ArticleFilters({
  categories,
  selectedCategory,
  onSelectCategory,
}: ArticleFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pb-6 border-b border-[#242424]/40 select-none">
      {/* "All" button */}
      <button
        onClick={() => onSelectCategory(null)}
        className={cn(
          "px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-300 border focus:outline-none rounded-none",
          selectedCategory === null
            ? "bg-white border-white text-black font-bold "
            : "border-[#242424] bg-[#101010] text-[#b3b3b3] hover:border-white hover:text-[#f5f5f5]"
        )}
      >
        Tất cả
      </button>

      {/* Dynamic Category buttons */}
      {categories.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={cn(
              "px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-300 border focus:outline-none rounded-none",
              isSelected
                ? "bg-white border-white text-black font-bold "
                : "border-[#242424] bg-[#101010] text-[#b3b3b3] hover:border-white hover:text-[#f5f5f5]"
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
