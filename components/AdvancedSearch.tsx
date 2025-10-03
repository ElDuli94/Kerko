import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  TextField,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Chip,
  IconButton,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Search as SearchIcon,
  History as HistoryIcon,
  TrendingUp as TrendingIcon,
  Clear as ClearIcon,
  LocationOn as LocationIcon,
  Category as CategoryIcon,
} from '@mui/icons-material';
import { useSearch } from '../contexts/SearchContext';

interface SearchSuggestion {
  id: string;
  text: string;
  type: 'recent' | 'trending' | 'category' | 'location';
  category?: string;
  count?: number;
}

const AdvancedSearch: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { searchHistory, suggestions, getSuggestions, addToHistory, updateFilters } = useSearch();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<SearchSuggestion[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  // Mock trending searches
  const trendingSearches = [
    { id: 'trend1', text: 'BMW X5', type: 'trending' as const, category: 'cars', count: 1247 },
    { id: 'trend2', text: 'iPhone 14', type: 'trending' as const, category: 'marketplace', count: 892 },
    { id: 'trend3', text: 'Apartment Belgrade', type: 'trending' as const, category: 'real-estate', count: 654 },
    { id: 'trend4', text: 'Frontend Developer', type: 'trending' as const, category: 'jobs', count: 423 },
    { id: 'trend5', text: 'Yamaha MT-07', type: 'trending' as const, category: 'motorcycles', count: 312 },
  ];

  // Mock popular categories
  const popularCategories = [
    { id: 'cat1', text: 'Cars', type: 'category' as const, category: 'cars' },
    { id: 'cat2', text: 'Real Estate', type: 'category' as const, category: 'real-estate' },
    { id: 'cat3', text: 'Jobs', type: 'category' as const, category: 'jobs' },
    { id: 'cat4', text: 'Electronics', type: 'category' as const, category: 'marketplace' },
  ];

  // Mock popular locations
  const popularLocations = [
    { id: 'loc1', text: 'Belgrade, Serbia', type: 'location' as const },
    { id: 'loc2', text: 'Zagreb, Croatia', type: 'location' as const },
    { id: 'loc3', text: 'Sarajevo, Bosnia', type: 'location' as const },
    { id: 'loc4', text: 'Skopje, North Macedonia', type: 'location' as const },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      getSuggestions(searchQuery);
      setShowSuggestions(true);
      
      // Filter suggestions based on search query
      const allSuggestions: SearchSuggestion[] = [
        ...searchHistory.map((query, index) => ({
          id: `recent-${index}`,
          text: query,
          type: 'recent' as const,
        })),
        ...trendingSearches.filter(trend => 
          trend.text.toLowerCase().includes(searchQuery.toLowerCase())
        ),
        ...popularCategories.filter(cat => 
          cat.text.toLowerCase().includes(searchQuery.toLowerCase())
        ),
        ...popularLocations.filter(loc => 
          loc.text.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      ];

      setFilteredSuggestions(allSuggestions.slice(0, 8));
    } else {
      setShowSuggestions(false);
      setFilteredSuggestions([]);
    }
  }, [searchQuery, searchHistory, getSuggestions]);

  const handleSearch = (query: string, category?: string) => {
    if (query.trim()) {
      addToHistory(query);
      updateFilters({ searchQuery: query, category });
      setSearchQuery(query);
      setShowSuggestions(false);
      
      // Navigate to search results or category page
      if (category) {
        window.location.href = `/${category}?q=${encodeURIComponent(query)}`;
      } else {
        window.location.href = `/search?q=${encodeURIComponent(query)}`;
      }
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleSearch(searchQuery);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowSuggestions(false);
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'recent':
        return <HistoryIcon fontSize="small" />;
      case 'trending':
        return <TrendingIcon fontSize="small" />;
      case 'category':
        return <CategoryIcon fontSize="small" />;
      case 'location':
        return <LocationIcon fontSize="small" />;
      default:
        return <SearchIcon fontSize="small" />;
    }
  };

  const getSuggestionColor = (type: string) => {
    switch (type) {
      case 'recent':
        return 'default';
      case 'trending':
        return 'primary';
      case 'category':
        return 'secondary';
      case 'location':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Box ref={searchRef} sx={{ position: 'relative', width: '100%' }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search for anything..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyPress={handleKeyPress}
        onFocus={() => setShowSuggestions(true)}
        InputProps={{
          startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
          endAdornment: searchQuery && (
            <IconButton size="small" onClick={clearSearch}>
              <ClearIcon fontSize="small" />
            </IconButton>
          ),
          sx: {
            bgcolor: 'background.paper',
            borderRadius: 2,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: 'divider',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: 'primary.main',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: 'primary.main',
              borderWidth: 2,
            },
          },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            height: isMobile ? 48 : 56,
            fontSize: isMobile ? '1rem' : '1.1rem',
          },
        }}
      />

      {/* Search Suggestions Dropdown */}
      {showSuggestions && (
        <Paper
          sx={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 1000,
            mt: 1,
            maxHeight: 400,
            overflow: 'auto',
            boxShadow: theme.shadows[8],
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          {searchQuery.trim() ? (
            // Show filtered suggestions when typing
            <>
              {filteredSuggestions.length > 0 && (
                <>
                  <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Suggestions
                    </Typography>
                  </Box>
                  <List dense>
                    {filteredSuggestions.map((suggestion) => (
                      <ListItem
                        key={suggestion.id}
                        onClick={() => handleSearch(suggestion.text, suggestion.category)}
                        sx={{
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'action.hover' },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          {getSuggestionIcon(suggestion.type)}
                        </ListItemIcon>
                        <ListItemText
                          primary={suggestion.text}
                          secondary={suggestion.count && `${suggestion.count} searches`}
                        />
                        {suggestion.category && (
                          <Chip
                            label={suggestion.category}
                            size="small"
                            color={getSuggestionColor(suggestion.type) as any}
                            variant="outlined"
                          />
                        )}
                      </ListItem>
                    ))}
                  </List>
                </>
              )}
            </>
          ) : (
            // Show popular searches when not typing
            <>
              {/* Recent Searches */}
              {searchHistory.length > 0 && (
                <>
                  <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Recent Searches
                    </Typography>
                  </Box>
                  <List dense>
                    {searchHistory.slice(0, 3).map((query, index) => (
                      <ListItem
                        key={`recent-${index}`}
                        onClick={() => handleSearch(query)}
                        sx={{
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'action.hover' },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <HistoryIcon fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary={query} />
                      </ListItem>
                    ))}
                  </List>
                  <Divider />
                </>
              )}

              {/* Trending Searches */}
              <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Trending Now
                </Typography>
              </Box>
              <List dense>
                {trendingSearches.slice(0, 4).map((trend) => (
                  <ListItem
                    key={trend.id}
                    onClick={() => handleSearch(trend.text, trend.category)}
                    sx={{
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <TrendingIcon fontSize="small" color="primary" />
                    </ListItemIcon>
                    <ListItemText
                      primary={trend.text}
                      secondary={`${trend.count} searches`}
                    />
                    <Chip
                      label={trend.category}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </ListItem>
                ))}
              </List>

              <Divider />

              {/* Popular Categories */}
              <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Browse Categories
                </Typography>
              </Box>
              <List dense>
                {popularCategories.map((category) => (
                  <ListItem
                    key={category.id}
                    onClick={() => handleSearch('', category.category)}
                    sx={{
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CategoryIcon fontSize="small" color="secondary" />
                    </ListItemIcon>
                    <ListItemText primary={category.text} />
                  </ListItem>
                ))}
              </List>
            </>
          )}
        </Paper>
      )}
    </Box>
  );
};

export default AdvancedSearch;


