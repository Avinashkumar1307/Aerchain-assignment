import React from 'react';
import { Search, X } from 'lucide-react';

const FilterBar = ({ filters, onFilterChange, onClearFilters }) => {
  const hasActiveFilters =
    filters.search || filters.status || filters.priority;

  return (
    <div className="card p-4 space-y-3 shadow-lg">
      {/* Search Input */}
      <div className="relative group">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 transition-colors group-focus-within:text-primary-600" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
          className="input pl-10 py-2 text-sm shadow-sm hover:shadow-md transition-shadow"
        />
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap gap-2">
        {/* Status Filter */}
        <select
          value={filters.status}
          onChange={(e) => onFilterChange('status', e.target.value)}
          className="px-3 py-1.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-xs font-semibold transition-all hover:border-gray-300 hover:shadow-md cursor-pointer"
        >
          <option value="">All Status</option>
          <option value="To Do">📋 To Do</option>
          <option value="In Progress">⚡ In Progress</option>
          <option value="Done">✅ Done</option>
        </select>

        {/* Priority Filter */}
        <select
          value={filters.priority}
          onChange={(e) => onFilterChange('priority', e.target.value)}
          className="px-3 py-1.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-xs font-semibold transition-all hover:border-gray-300 hover:shadow-md cursor-pointer"
        >
          <option value="">All Priority</option>
          <option value="Low">🟢 Low</option>
          <option value="Medium">🟡 Medium</option>
          <option value="High">🟠 High</option>
          <option value="Urgent">🔴 Urgent</option>
        </select>

        {/* Sort By */}
        <select
          value={filters.sortBy}
          onChange={(e) => onFilterChange('sortBy', e.target.value)}
          className="px-3 py-1.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-xs font-semibold transition-all hover:border-gray-300 hover:shadow-md cursor-pointer"
        >
          <option value="createdAt">📅 Newest</option>
          <option value="dueDate">⏰ Due Date</option>
          <option value="priority">⭐ Priority</option>
          <option value="title">🔤 Title</option>
        </select>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="px-3 py-1.5 text-xs font-bold text-red-600 hover:text-white hover:bg-red-600 bg-red-50 border-2 border-red-200 rounded-lg transition-all duration-300 flex items-center gap-1.5 hover:scale-105 active:scale-95 shadow-sm hover:shadow-lg"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-100 animate-fade-in">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mr-1 self-center">Active:</span>
          {filters.search && (
            <span className="badge bg-gradient-to-r from-primary-100 to-primary-50 text-primary-800 border border-primary-200 shadow-sm hover:shadow-md transition-shadow text-[10px]">
              "{filters.search}"
            </span>
          )}
          {filters.status && (
            <span className="badge bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800 border border-blue-200 shadow-sm hover:shadow-md transition-shadow text-[10px]">
              {filters.status}
            </span>
          )}
          {filters.priority && (
            <span className="badge bg-gradient-to-r from-purple-100 to-purple-50 text-purple-800 border border-purple-200 shadow-sm hover:shadow-md transition-shadow text-[10px]">
              {filters.priority}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterBar;
