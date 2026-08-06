import React from 'react';
import { Search, SlidersHorizontal, X, Sparkles, Filter } from 'lucide-react';
import { Category, FilterState } from '../types';

interface ProductSearchFilterProps {
  categories: { id: Category; label: string }[];
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  totalResults: number;
}

export const ProductSearchFilter: React.FC<ProductSearchFilterProps> = ({
  categories,
  filters,
  onFilterChange,
  totalResults,
}) => {
  const handleCategorySelect = (cat: Category) => {
    onFilterChange({ ...filters, category: cat });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, searchQuery: e.target.value });
  };

  const handleDietaryToggle = (key: keyof FilterState['dietary']) => {
    onFilterChange({
      ...filters,
      dietary: {
        ...filters.dietary,
        [key]: !filters.dietary[key],
      },
    });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({
      ...filters,
      priceRange: [200, Number(e.target.value)],
    });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({
      ...filters,
      sortBy: e.target.value as FilterState['sortBy'],
    });
  };

  const clearAllFilters = () => {
    onFilterChange({
      searchQuery: '',
      category: 'all',
      dietary: {
        egglessOnly: false,
        glutenFreeOnly: false,
        bestsellersOnly: false,
      },
      priceRange: [200, 2500],
      sortBy: 'featured',
    });
  };

  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.category !== 'all' ||
    filters.dietary.egglessOnly ||
    filters.dietary.glutenFreeOnly ||
    filters.dietary.bestsellersOnly ||
    filters.priceRange[1] < 2500 ||
    filters.sortBy !== 'featured';

  return (
    <div className="bg-[#0D0D0F] border border-white/5 rounded-xl p-5 md:p-6 mb-8 text-[#E0E0E0] shadow-2xl space-y-5">
      
      {/* Top Search Header */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Search Bar Input */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search collection (e.g. Nutella, Walnut, Gold, Mousse)..."
            value={filters.searchQuery}
            onChange={handleSearchChange}
            className="w-full bg-[#161618] text-[#E0E0E0] placeholder-[#E0E0E0]/40 text-xs rounded-sm pl-11 pr-10 py-3 border border-white/10 focus:border-[#C5A059] focus:outline-none transition-colors"
          />
          <Search className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-3.5 opacity-80" />
          {filters.searchQuery && (
            <button
              onClick={() => onFilterChange({ ...filters, searchQuery: '' })}
              className="absolute right-3.5 top-3.5 text-[#E0E0E0]/50 hover:text-[#E0E0E0]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2 shrink-0">
          <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" />
          <span className="text-[10px] font-bold text-[#E0E0E0]/60 uppercase tracking-widest hidden sm:inline">Sort By</span>
          <select
            value={filters.sortBy}
            onChange={handleSortChange}
            className="bg-[#161618] text-[#E0E0E0] text-xs font-medium rounded-sm px-3 py-3 border border-white/10 focus:border-[#C5A059] focus:outline-none cursor-pointer"
          >
            <option value="featured">Featured Indulgences</option>
            <option value="rating">Top Rated (5.0★)</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>

      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategorySelect(cat.id)}
            className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
              filters.category === cat.id
                ? 'bg-[#C5A059] text-[#0A0A0B]'
                : 'bg-[#161618] text-[#E0E0E0]/70 hover:bg-white/5 border border-white/5'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Dietary & Price Range Filter Row */}
      <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs">
        
        {/* Dietary Toggles */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold text-[#C5A059] uppercase tracking-widest text-[10px] flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter Treats:
          </span>

          <label className="flex items-center gap-2 bg-[#161618] px-3 py-1.5 rounded-sm border border-white/5 cursor-pointer hover:border-[#C5A059]/40 select-none">
            <input
              type="checkbox"
              checked={filters.dietary.egglessOnly}
              onChange={() => handleDietaryToggle('egglessOnly')}
              className="accent-[#C5A059]"
            />
            <span className="text-[#25D366] font-bold text-xs">100% Eggless Only</span>
          </label>

          <label className="flex items-center gap-2 bg-[#161618] px-3 py-1.5 rounded-sm border border-white/5 cursor-pointer hover:border-[#C5A059]/40 select-none">
            <input
              type="checkbox"
              checked={filters.dietary.glutenFreeOnly}
              onChange={() => handleDietaryToggle('glutenFreeOnly')}
              className="accent-[#C5A059]"
            />
            <span className="text-xs text-[#E0E0E0]/80">Gluten-Free</span>
          </label>

          <label className="flex items-center gap-2 bg-[#161618] px-3 py-1.5 rounded-sm border border-white/5 cursor-pointer hover:border-[#C5A059]/40 select-none">
            <input
              type="checkbox"
              checked={filters.dietary.bestsellersOnly}
              onChange={() => handleDietaryToggle('bestsellersOnly')}
              className="accent-[#C5A059]"
            />
            <span className="text-[#C5A059] font-bold text-xs">★ Bestsellers</span>
          </label>
        </div>

        {/* Max Price Slider */}
        <div className="flex items-center gap-3 min-w-[200px]">
          <span className="text-[#E0E0E0]/60 font-medium text-xs">Max Price: <strong className="text-[#C5A059]">₹{filters.priceRange[1]}</strong></span>
          <input
            type="range"
            min="250"
            max="2500"
            step="50"
            value={filters.priceRange[1]}
            onChange={handlePriceChange}
            className="w-full accent-[#C5A059] cursor-pointer"
          />
        </div>

      </div>

      {/* Results Header & Active Filter Badges */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="text-[#E0E0E0]/60">
          Showing <strong className="text-[#C5A059]">{totalResults}</strong> handcrafted delights
        </p>

        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-[#C5A059] hover:underline flex items-center gap-1 font-bold text-xs uppercase tracking-wider"
          >
            <X className="w-3.5 h-3.5" /> Clear All Filters
          </button>
        )}
      </div>

    </div>
  );
};
