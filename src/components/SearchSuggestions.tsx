import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

interface SearchSuggestionsProps {
  searchTerm: string;
  onSuggestionClick: (suggestion: string) => void;
  suggestions: string[];
  isLoading: boolean;
}

const SearchSuggestions: React.FC<SearchSuggestionsProps> = ({
  searchTerm,
  onSuggestionClick,
  suggestions,
  isLoading
}) => {
  if (!searchTerm || searchTerm.length < 2) return null;

  return (
    <div className="absolute top-full left-0 right-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg z-10 mt-1">
      {isLoading ? (
        <div className="p-3 text-center text-gray-500 dark:text-gray-400">
          <div className="animate-spin inline-block w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full mr-2"></div>
          Searching...
        </div>
      ) : suggestions.length > 0 ? (
        <div className="max-h-60 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSuggestionClick(suggestion)}
              className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
            >
              <Search size={16} className="text-gray-400" />
              <span className="text-gray-800 dark:text-white">{suggestion}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="p-3 text-center text-gray-500 dark:text-gray-400">
          No suggestions found
        </div>
      )}
    </div>
  );
};

export default SearchSuggestions;