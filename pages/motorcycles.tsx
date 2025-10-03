import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  TextField,
  Button,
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
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ListingCard from '../components/ListingCard';
import { useSearch } from '../contexts/SearchContext';

// Import mock data
import listingsData from '../mock-data/listings.json';

const MotorcyclesPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { currentFilters, updateFilters } = useSearch();
  
  const [listings, setListings] = useState<any[]>([]);
  const [filteredListings, setFilteredListings] = useState<any[]>([]);
  const [showFilters, setShowFilters] = useState(!isMobile);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [priceRange, setPriceRange] = useState<number[]>([0, 50000]);
  const [selectedCondition, setSelectedCondition] = useState('');

  const makes = ['Yamaha', 'Honda', 'Kawasaki', 'Suzuki', 'BMW', 'Ducati', 'KTM', 'Triumph'];
  const conditions = ['New', 'Like new', 'Good', 'Fair', 'Poor'];
  const years = Array.from({ length: 25 }, (_, i) => 2024 - i);

  useEffect(() => {
    // Filter motorcycle listings
    const motorcycleListings = listingsData.listings.filter(
      listing => listing.category === 'motorcycles'
    );
    setListings(motorcycleListings);
  }, []);

  useEffect(() => {
    // Filter listings based on current filters
    let filtered = listings;

    if (searchQuery) {
      filtered = filtered.filter(listing => 
        listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedMake) {
      filtered = filtered.filter(listing => 
        listing.specifications?.brand === selectedMake
      );
    }

    if (selectedModel) {
      filtered = filtered.filter(listing => 
        listing.specifications?.model === selectedModel
      );
    }

    if (selectedYear) {
      filtered = filtered.filter(listing => 
        listing.specifications?.year === selectedYear
      );
    }

    if (priceRange[0] > 0 || priceRange[1] < 50000) {
      filtered = filtered.filter(listing => 
        listing.price && listing.price >= priceRange[0] && listing.price <= priceRange[1]
      );
    }

    if (selectedCondition) {
      filtered = filtered.filter(listing => 
        listing.condition === selectedCondition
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
  }, [listings, searchQuery, selectedMake, selectedModel, selectedYear, priceRange, selectedCondition, currentFilters.sortBy]);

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
        label="Search motorcycles"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        sx={{ mb: 3 }}
      />

      {/* Make */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Make</InputLabel>
        <Select
          value={selectedMake}
          onChange={(e) => setSelectedMake(e.target.value)}
          label="Make"
        >
          <MenuItem value="">All Makes</MenuItem>
          {makes.map((make) => (
            <MenuItem key={make} value={make}>
              {make}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Model */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Model</InputLabel>
        <Select
          value={selectedModel}
          onChange={(e) => setSelectedModel(e.target.value)}
          label="Model"
        >
          <MenuItem value="">All Models</MenuItem>
          {/* Add models based on selected make */}
        </Select>
      </FormControl>

      {/* Year */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Year</InputLabel>
        <Select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          label="Year"
        >
          <MenuItem value="">All Years</MenuItem>
          {years.map((year) => (
            <MenuItem key={year} value={year.toString()}>
              {year}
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
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 50000])}
            sx={{ flex: 1 }}
          />
        </Box>
      </Box>

      {/* Condition */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Condition</InputLabel>
        <Select
          value={selectedCondition}
          onChange={(e) => setSelectedCondition(e.target.value)}
          label="Condition"
        >
          <MenuItem value="">All Conditions</MenuItem>
          {conditions.map((condition) => (
            <MenuItem key={condition} value={condition}>
              {condition}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Paper>
  );

  return (
    <>
      <Head>
        <title>Motorcycles - Kerko</title>
        <meta name="description" content="Find motorcycles for sale in the Balkans on Kerko marketplace." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
                🏍️ Motorcycles
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Find your perfect motorcycle from our extensive collection.
              </Typography>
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
                      {filteredListings.length} motorcycles found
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

                {/* Listings Grid */}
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
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                      No motorcycles found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Try adjusting your search criteria
                    </Typography>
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

export default MotorcyclesPage;


