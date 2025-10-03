import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Types
interface SearchFilters {
  category?: string;
  subcategory?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  condition?: string;
  sortBy?: 'price_asc' | 'price_desc' | 'date_desc' | 'date_asc' | 'relevance';
  searchQuery?: string;
}

interface SavedSearch {
  id: string;
  name: string;
  filters: SearchFilters;
  createdAt: string;
  resultsCount?: number;
}

interface SearchState {
  currentFilters: SearchFilters;
  savedSearches: SavedSearch[];
  searchHistory: string[];
  suggestions: string[];
  loading: boolean;
}

interface SearchContextType extends SearchState {
  updateFilters: (filters: Partial<SearchFilters>) => void;
  clearFilters: () => void;
  saveSearch: (name: string) => void;
  deleteSavedSearch: (id: string) => void;
  addToHistory: (query: string) => void;
  clearHistory: () => void;
  getSuggestions: (query: string) => void;
}

// Action types
type SearchAction =
  | { type: 'UPDATE_FILTERS'; payload: Partial<SearchFilters> }
  | { type: 'CLEAR_FILTERS' }
  | { type: 'SAVE_SEARCH'; payload: SavedSearch }
  | { type: 'DELETE_SAVED_SEARCH'; payload: string }
  | { type: 'ADD_TO_HISTORY'; payload: string }
  | { type: 'CLEAR_HISTORY' }
  | { type: 'SET_SUGGESTIONS'; payload: string[] }
  | { type: 'SET_LOADING'; payload: boolean };

// Initial state
const initialState: SearchState = {
  currentFilters: {
    sortBy: 'date_desc',
  },
  savedSearches: [],
  searchHistory: [],
  suggestions: [],
  loading: false,
};

// Reducer
const searchReducer = (state: SearchState, action: SearchAction): SearchState => {
  switch (action.type) {
    case 'UPDATE_FILTERS':
      return {
        ...state,
        currentFilters: { ...state.currentFilters, ...action.payload },
      };
    
    case 'CLEAR_FILTERS':
      return {
        ...state,
        currentFilters: { sortBy: 'date_desc' },
      };
    
    case 'SAVE_SEARCH':
      return {
        ...state,
        savedSearches: [...state.savedSearches, action.payload],
      };
    
    case 'DELETE_SAVED_SEARCH':
      return {
        ...state,
        savedSearches: state.savedSearches.filter(search => search.id !== action.payload),
      };
    
    case 'ADD_TO_HISTORY':
      const newHistory = [action.payload, ...state.searchHistory.filter(q => q !== action.payload)].slice(0, 10);
      return {
        ...state,
        searchHistory: newHistory,
      };
    
    case 'CLEAR_HISTORY':
      return {
        ...state,
        searchHistory: [],
      };
    
    case 'SET_SUGGESTIONS':
      return {
        ...state,
        suggestions: action.payload,
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };
    
    default:
      return state;
  }
};

// Context
const SearchContext = createContext<SearchContextType | undefined>(undefined);

// Provider component
export const SearchProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(searchReducer, initialState);

  const updateFilters = (filters: Partial<SearchFilters>) => {
    dispatch({ type: 'UPDATE_FILTERS', payload: filters });
  };

  const clearFilters = () => {
    dispatch({ type: 'CLEAR_FILTERS' });
  };

  const saveSearch = (name: string) => {
    const newSearch: SavedSearch = {
      id: Date.now().toString(),
      name,
      filters: state.currentFilters,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'SAVE_SEARCH', payload: newSearch });
  };

  const deleteSavedSearch = (id: string) => {
    dispatch({ type: 'DELETE_SAVED_SEARCH', payload: id });
  };

  const addToHistory = (query: string) => {
    if (query.trim()) {
      dispatch({ type: 'ADD_TO_HISTORY', payload: query.trim() });
    }
  };

  const clearHistory = () => {
    dispatch({ type: 'CLEAR_HISTORY' });
  };

  const getSuggestions = (query: string) => {
    // Mock suggestions based on query
    const mockSuggestions = [
      'BMW X5',
      'iPhone 14',
      'Apartment Belgrade',
      'Job Frontend Developer',
      'Yamaha MT-07',
      'Beneteau Oceanis',
    ].filter(suggestion => 
      suggestion.toLowerCase().includes(query.toLowerCase())
    );
    
    dispatch({ type: 'SET_SUGGESTIONS', payload: mockSuggestions });
  };

  const value: SearchContextType = {
    ...state,
    updateFilters,
    clearFilters,
    saveSearch,
    deleteSavedSearch,
    addToHistory,
    clearHistory,
    getSuggestions,
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};

// Hook to use the context
export const useSearch = (): SearchContextType => {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};

