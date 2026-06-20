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
    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pb-6 border-b border-tarot-border/40 select-none">
      {/* "All" button */}
      <button
        onClick={() => onSelectCategory(null)}
        className={cn(
          "px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-300 border focus:outline-none rounded-none",
          selectedCategory === null
            ? "bg-tarot-gold border-tarot-gold text-tarot-background font-bold shadow-[0_0_10px_rgba(216,190,122,0.15)]"
            : "border-tarot-border bg-tarot-surface text-tarot-text-muted hover:border-tarot-primary hover:text-tarot-text"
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
                ? "bg-tarot-gold border-tarot-gold text-tarot-background font-bold shadow-[0_0_10px_rgba(216,190,122,0.15)]"
                : "border-tarot-border bg-tarot-surface text-tarot-text-muted hover:border-tarot-primary hover:text-tarot-text"
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
