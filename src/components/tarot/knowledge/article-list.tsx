"use client";

import * as React from "react";
import { tarotArticles } from "@/data/tarot-articles";
import { ArticleCard } from "./article-card";
import { ArticleFilters } from "./article-filters";
import { ArticleSearch } from "./article-search";
import { TarotButton } from "../shared/tarot-button";
import { Reveal } from "../shared/reveal";

export function ArticleList() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
  const [visibleCount, setVisibleCount] = React.useState(6);

  // Extract unique categories (except "All")
  const categories = React.useMemo(() => {
    const allCats = tarotArticles.map(a => a.category);
    return Array.from(new Set(allCats));
  }, []);

  // Filtered articles
  const filteredArticles = React.useMemo(() => {
    return tarotArticles.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory ? article.category === selectedCategory : true;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  return (
    <div className="space-y-8">
      {/* Search and Filters Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-tarot-border/40">
        <ArticleSearch query={searchQuery} onSearchChange={setSearchQuery} />
        <span className="text-xs text-tarot-text-muted font-sans font-light">
          Tìm thấy <strong>{filteredArticles.length}</strong> bài viết
        </span>
      </div>

      <ArticleFilters
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setVisibleCount(6); // Reset visible count on filter
        }}
      />

      {/* Grid List */}
      {displayedArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedArticles.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.05} yOffset={15}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border border-dashed border-tarot-border">
          <p className="text-tarot-text-muted font-sans text-sm font-light">
            Không tìm thấy bài viết nào phù hợp với từ khóa hoặc danh mục đã chọn.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory(null);
              setVisibleCount(6);
            }}
            className="text-tarot-gold text-xs font-semibold hover:underline mt-2 font-sans focus:outline-none"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      )}

      {/* Pagination Load More Button */}
      {filteredArticles.length > visibleCount && (
        <div className="flex justify-center pt-8">
          <TarotButton variant="secondary" onClick={handleLoadMore}>
            Xem thêm bài viết
          </TarotButton>
        </div>
      )}
    </div>
  );
}
