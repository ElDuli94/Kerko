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
  CircularProgress,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Search as SearchIcon,
  AutoAwesome as AIIcon,
  History as HistoryIcon,
  TrendingUp as TrendingIcon,
  Clear as ClearIcon,
  Mic as MicIcon,
  MicOff as MicOffIcon,
  Image as ImageIcon,
} from '@mui/icons-material';
import { useSearch } from '../contexts/SearchContext';
import { useGamification } from '../contexts/GamificationContext';
import { useRouter } from 'next/router';
import ImageSearch from './ImageSearch';

interface AISearchResult {
  id: string;
  text: string;
  type: 'ai_suggestion' | 'natural_language' | 'image_search' | 'voice_search';
  confidence: number;
  category?: string;
  filters?: any;
}

const AISearch: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { searchHistory, getSuggestions, addToHistory, updateFilters } = useSearch();
  const { addPoints, updateStats } = useGamification();
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [aiResults, setAiResults] = useState<AISearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const [imageSearchOpen, setImageSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Mock AI processing function
  const processAISearch = async (query: string): Promise<AISearchResult[]> => {
    setIsLoading(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const results: AISearchResult[] = [];
    
    // Natural language processing examples
    if (query.toLowerCase().includes('red bmw') && query.toLowerCase().includes('under')) {
      const priceMatch = query.match(/under (\d+)/i);
      const price = priceMatch ? parseInt(priceMatch[1]) : 30000;
      
      results.push({
        id: 'ai-1',
        text: `Red BMW cars under ${price.toLocaleString()} EUR`,
        type: 'ai_suggestion',
        confidence: 0.95,
        category: 'cars',
        filters: {
          category: 'cars',
          color: 'Red',
          brand: 'BMW',
          maxPrice: price * 1000, // Convert to actual price
        }
      });
    }
    
    if (query.toLowerCase().includes('apartment') && query.toLowerCase().includes('sea view')) {
      results.push({
        id: 'ai-2',
        text: 'Apartments with sea view',
        type: 'ai_suggestion',
        confidence: 0.92,
        category: 'real-estate',
        filters: {
          category: 'real-estate',
          features: ['Sea view'],
        }
      });
    }
    
    if (query.toLowerCase().includes('job') && query.toLowerCase().includes('developer')) {
      results.push({
        id: 'ai-3',
        text: 'Developer jobs',
        type: 'ai_suggestion',
        confidence: 0.88,
        category: 'jobs',
        filters: {
          category: 'jobs',
          subcategory: 'it',
          keywords: ['developer', 'programming'],
        }
      });
    }
    
    // Add generic AI suggestions
    if (results.length === 0) {
      results.push({
        id: 'ai-generic',
        text: `Search results for "${query}"`,
        type: 'ai_suggestion',
        confidence: 0.75,
        filters: {
          searchQuery: query,
        }
      });
    }
    
    setIsLoading(false);
    return results;
  };

  // Voice recognition setup
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';
      
      recognitionInstance.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        handleSearch(transcript);
      };
      
      recognitionInstance.onend = () => {
        setIsListening(false);
      };
      
      setRecognition(recognitionInstance);
    }
  }, []);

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
    if (searchQuery.trim() && searchQuery.length > 2) {
      const timeoutId = setTimeout(() => {
        processAISearch(searchQuery).then(setAiResults);
        setShowSuggestions(true);
      }, 300); // Debounce for 300ms
      
      return () => clearTimeout(timeoutId);
    } else {
      setAiResults([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  const handleSearch = async (query: string) => {
    if (query.trim()) {
      addToHistory(query);
      updateFilters({ searchQuery: query });
      setSearchQuery(query);
      setShowSuggestions(false);
      
      // Process AI search
      const results = await processAISearch(query);
      if (results.length > 0) {
        const bestResult = results[0];
        if (bestResult.filters) {
          updateFilters(bestResult.filters);
        }
        window.location.href = `/search?q=${encodeURIComponent(query)}`;
      }
    }
  };

  const handleVoiceSearch = () => {
    if (recognition) {
      if (isListening) {
        recognition.stop();
        setIsListening(false);
      } else {
        recognition.start();
        setIsListening(true);
      }
    }
  };

  const handleImageSearch = () => {
    setImageSearchOpen(true);
    addPoints(5, 'Opened image search'); // Gamification: Add points for opening image search
  };

  const handleImageSearchResults = (results: any[]) => {
    if (results.length > 0) {
      // Navigate to search results with image search context
      router.push(`/search?type=image&results=${results.length}`);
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
    setAiResults([]);
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'ai_suggestion':
        return <AIIcon fontSize="small" color="primary" />;
      case 'natural_language':
        return <SearchIcon fontSize="small" />;
      case 'image_search':
        return <ImageIcon fontSize="small" />;
      case 'voice_search':
        return <MicIcon fontSize="small" />;
      default:
        return <SearchIcon fontSize="small" />;
    }
  };

  return (
    <Box ref={searchRef} sx={{ position: 'relative', width: '100%' }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Ask me anything... 'Find me a red BMW under 30k'"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyPress={handleKeyPress}
        onFocus={() => setShowSuggestions(true)}
        InputProps={{
          startAdornment: (
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
              {isLoading ? (
                <CircularProgress size={20} />
              ) : (
                <AIIcon sx={{ color: 'primary.main' }} />
              )}
            </Box>
          ),
          endAdornment: (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <IconButton
                size="small"
                onClick={handleImageSearch}
                sx={{ mr: 0.5 }}
                title="Image Search"
              >
                <ImageIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                onClick={handleVoiceSearch}
                sx={{ mr: 0.5 }}
                title="Voice Search"
                color={isListening ? 'primary' : 'default'}
              >
                {isListening ? <MicOffIcon fontSize="small" /> : <MicIcon fontSize="small" />}
              </IconButton>
              {searchQuery && (
                <IconButton size="small" onClick={clearSearch}>
                  <ClearIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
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

      {/* AI Search Suggestions */}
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
            // AI Results
            <>
              {aiResults.length > 0 && (
                <>
                  <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <AIIcon color="primary" />
                      <Typography variant="subtitle2" color="primary">
                        AI Suggestions
                      </Typography>
                    </Box>
                  </Box>
                  <List dense>
                    {aiResults.map((result) => (
                      <ListItem
                        key={result.id}
                        onClick={() => handleSearch(result.text)}
                        sx={{
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'action.hover' },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          {getResultIcon(result.type)}
                        </ListItemIcon>
                        <ListItemText
                          primary={result.text}
                          secondary={`Confidence: ${Math.round(result.confidence * 100)}%`}
                        />
                        {result.category && (
                          <Chip
                            label={result.category}
                            size="small"
                            color="primary"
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
            // Popular searches when not typing
            <>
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
                </>
              )}
            </>
          )}
        </Paper>
      )}
      
      {/* Image Search Dialog */}
      <ImageSearch
        open={imageSearchOpen}
        onClose={() => setImageSearchOpen(false)}
        onResults={handleImageSearchResults}
      />
    </Box>
  );
};

export default AISearch;
