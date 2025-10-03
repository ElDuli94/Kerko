import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  TextField,
  Button,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
  Clear as ClearIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ListingCard from '../components/ListingCard';
import { useSearch } from '../contexts/SearchContext';

// Import mock data
import listingsData from '../mock-data/listings.json';
import categoriesData from '../mock-data/categories.json';

const SearchPage: React.FC = () => {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { currentFilters, updateFilters, addToHistory } = useSearch();
  
  const [listings, setListings] = useState<any[]>([]);
  const [filteredListings, setFilteredListings] = useState<any[]>([]);
  const [showFilters, setShowFilters] = useState(!isMobile);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [priceRange, setPriceRange] = useState<number[]>([0, 100000]);

  const locations = ['Belgrade', 'Zagreb', 'Sarajevo', 'Tirana', 'Skopje', 'Pristina'];

  useEffect(() => {
    // Get search query from URL
    const { q } = router.query;
    if (q) {
      setSearchQuery(q as string);
      updateFilters({ searchQuery: q as string });
    }
  }, [router.query, updateFilters]);

  useEffect(() => {
    // Filter all listings
    let filtered = listingsData.listings;

    if (searchQuery) {
      filtered = filtered.filter(listing => 
        listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(listing => 
        listing.category === selectedCategory
      );
    }

    if (selectedLocation) {
      filtered = filtered.filter(listing => 
        listing.location.includes(selectedLocation)
      );
    }

    if (priceRange[0] > 0 || priceRange[1] < 100000) {
      filtered = filtered.filter(listing => 
        listing.price && listing.price >= priceRange[0] && listing.price <= priceRange[1]
      );
    }

    // Apply sorting
    switch (currentFilters.sortBy) {
      case 'price_asc':
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case 'price_desc':
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case 'date_desc':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'date_asc':
        filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
    }

    setFilteredListings(filtered);
  }, [searchQuery, selectedCategory, selectedLocation, priceRange, currentFilters.sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      addToHistory(searchQuery.trim());
      updateFilters({ searchQuery: searchQuery.trim() });
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedLocation('');
    setPriceRange([0, 100000]);
    updateFilters({ sortBy: 'date_desc' });
    router.push('/search');
  };

  const FilterPanel = () => (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <FilterIcon sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          Filters
        </Typography>
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        label="Search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        sx={{ mb: 3 }}
      />

      {/* Category */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Category</InputLabel>
        <Select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          label="Category"
        >
          <MenuItem value="">All Categories</MenuItem>
          {categoriesData.categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {category.icon} {category.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Location */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Location</InputLabel>
        <Select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          label="Location"
        >
          <MenuItem value="">All Locations</MenuItem>
          {locations.map((location) => (
            <MenuItem key={location} value={location}>
              {location}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Price Range */}
      <Box sx={{ mb: 3 }}>
        <Typography gutterBottom>Price Range (EUR)</Typography>
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <TextField
            size="small"
            label="Min"
            type="number"
            value={priceRange[0]}
            onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
            sx={{ flex: 1 }}
          />
          <TextField
            size="small"
            label="Max"
            type="number"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 100000])}
            sx={{ flex: 1 }}
          />
        </Box>
      </Box>

      <Button
        variant="outlined"
        fullWidth
        onClick={clearFilters}
        startIcon={<ClearIcon />}
      >
        Clear Filters
      </Button>
    </Paper>
  );

  return (
    <>
      <Head>
        <title>Search Results - Kerko</title>
        <meta name="description" content="Search results for your query on Kerko marketplace." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
                Search Results
              </Typography>
              {searchQuery && (
                <Typography variant="body1" color="text.secondary">
                  Results for "{searchQuery}"
                </Typography>
              )}
            </Box>

            <Grid container spacing={3}>
              {/* Filters Sidebar */}
              <Grid size={{ xs: 12, md: 3 }}>
                {showFilters && <FilterPanel />}
                {isMobile && (
                  <Button
                    variant="outlined"
                    startIcon={<FilterIcon />}
                    onClick={() => setShowFilters(!showFilters)}
                    fullWidth
                    sx={{ mb: 2 }}
                  >
                    {showFilters ? 'Hide Filters' : 'Show Filters'}
                  </Button>
                )}
              </Grid>

              {/* Main Content */}
              <Grid size={{ xs: 12, md: 9 }}>
                {/* Toolbar */}
                <Paper sx={{ p: 2, mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body1">
                      {filteredListings.length} results found
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      {/* Sort */}
                      <FormControl size="small" sx={{ minWidth: 120 }}>
                        <InputLabel>Sort by</InputLabel>
                        <Select
                          value={currentFilters.sortBy || 'date_desc'}
                          onChange={(e) => updateFilters({ sortBy: e.target.value as any })}
                          label="Sort by"
                        >
                          <MenuItem value="date_desc">Newest first</MenuItem>
                          <MenuItem value="date_asc">Oldest first</MenuItem>
                          <MenuItem value="price_asc">Price: Low to High</MenuItem>
                          <MenuItem value="price_desc">Price: High to Low</MenuItem>
                          <MenuItem value="relevance">Most relevant</MenuItem>
                        </Select>
                      </FormControl>

                      {/* View Mode */}
                      <Box>
                        <IconButton
                          onClick={() => setViewMode('grid')}
                          color={viewMode === 'grid' ? 'primary' : 'default'}
                        >
                          <ViewModuleIcon />
                        </IconButton>
                        <IconButton
                          onClick={() => setViewMode('list')}
                          color={viewMode === 'list' ? 'primary' : 'default'}
                        >
                          <ViewListIcon />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                </Paper>

                {/* Active Filters */}
                {(searchQuery || selectedCategory || selectedLocation || priceRange[0] > 0 || priceRange[1] < 100000) && (
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Active filters:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {searchQuery && (
                        <Chip
                          label={`Search: ${searchQuery}`}
                          onDelete={() => setSearchQuery('')}
                          size="small"
                        />
                      )}
                      {selectedCategory && (
                        <Chip
                          label={`Category: ${categoriesData.categories.find(c => c.id === selectedCategory)?.name}`}
                          onDelete={() => setSelectedCategory('')}
                          size="small"
                        />
                      )}
                      {selectedLocation && (
                        <Chip
                          label={`Location: ${selectedLocation}`}
                          onDelete={() => setSelectedLocation('')}
                          size="small"
                        />
                      )}
                      {(priceRange[0] > 0 || priceRange[1] < 100000) && (
                        <Chip
                          label={`Price: €${priceRange[0]} - €${priceRange[1]}`}
                          onDelete={() => setPriceRange([0, 100000])}
                          size="small"
                        />
                      )}
                    </Box>
                  </Box>
                )}

                {/* Search Results */}
                {filteredListings.length > 0 ? (
                  <Grid container spacing={3}>
                    {filteredListings.map((listing) => (
                      <Grid 
                        size={{ xs: 12, sm: 6, lg: viewMode === 'grid' ? 4 : 12 }} 
                        key={listing.id}
                      >
                        <ListingCard listing={listing} />
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 8 }}>
                    <SearchIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                      No results found
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Try adjusting your search terms or filters
                    </Typography>
                    <Button variant="outlined" onClick={clearFilters}>
                      Clear all filters
                    </Button>
                  </Box>
                )}
              </Grid>
            </Grid>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default SearchPage;

