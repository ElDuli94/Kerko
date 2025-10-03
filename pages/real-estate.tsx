import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Chip,
  Slider,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  FilterList as FilterIcon,
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ListingCard from '../components/ListingCard';
import ChatbotTrigger from '../components/ChatbotTrigger';
import { useSearch } from '../contexts/SearchContext';

// Import mock data
import listingsData from '../mock-data/listings.json';

const RealEstatePage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { currentFilters, updateFilters } = useSearch();
  
  const [listings, setListings] = useState<any[]>([]);
  const [filteredListings, setFilteredListings] = useState<any[]>([]);
  const [showFilters, setShowFilters] = useState(!isMobile);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000000]);
  const [areaRange, setAreaRange] = useState<number[]>([0, 500]);

  // Filter states
  const [selectedType, setSelectedType] = useState('');
  const [selectedBedrooms, setSelectedBedrooms] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const propertyTypes = ['Apartment', 'House', 'Commercial', 'Vacation Home', 'Land'];
  const bedroomOptions = ['1', '2', '3', '4', '5+'];
  const locations = ['Belgrade', 'Zagreb', 'Sarajevo', 'Tirana', 'Skopje', 'Pristina'];

  useEffect(() => {
    // Filter real estate listings
    const realEstateListings = listingsData.listings.filter(
      listing => listing.category === 'real-estate'
    );
    setListings(realEstateListings);
    setFilteredListings(realEstateListings);
  }, []);

  useEffect(() => {
    // Apply filters
    let filtered = listings;

    if (selectedType) {
      filtered = filtered.filter(listing => 
        listing.specifications.type === selectedType
      );
    }

    if (selectedBedrooms) {
      filtered = filtered.filter(listing => 
        listing.specifications.bedrooms === parseInt(selectedBedrooms)
      );
    }

    if (selectedLocation) {
      filtered = filtered.filter(listing => 
        listing.location.includes(selectedLocation)
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(listing => 
        listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (priceRange[0] > 0 || priceRange[1] < 1000000) {
      filtered = filtered.filter(listing => 
        listing.price && listing.price >= priceRange[0] && listing.price <= priceRange[1]
      );
    }

    if (areaRange[0] > 0 || areaRange[1] < 500) {
      filtered = filtered.filter(listing => 
        listing.specifications.area && 
        listing.specifications.area >= areaRange[0] && 
        listing.specifications.area <= areaRange[1]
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
  }, [listings, selectedType, selectedBedrooms, selectedLocation, searchQuery, priceRange, areaRange, currentFilters.sortBy]);

  const clearFilters = () => {
    setSelectedType('');
    setSelectedBedrooms('');
    setSelectedLocation('');
    setSearchQuery('');
    setPriceRange([0, 1000000]);
    setAreaRange([0, 500]);
    updateFilters({ sortBy: 'date_desc' });
  };

  const FilterPanel = () => (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <FilterIcon sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          Property Filters
        </Typography>
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        label="Search properties"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        sx={{ mb: 3 }}
      />

      {/* Property Type */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Property Type</InputLabel>
        <Select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          label="Property Type"
        >
          <MenuItem value="">All Types</MenuItem>
          {propertyTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Bedrooms */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Bedrooms</InputLabel>
        <Select
          value={selectedBedrooms}
          onChange={(e) => setSelectedBedrooms(e.target.value)}
          label="Bedrooms"
        >
          <MenuItem value="">Any</MenuItem>
          {bedroomOptions.map((bedrooms) => (
            <MenuItem key={bedrooms} value={bedrooms}>
              {bedrooms} bedroom{bedrooms !== '1' ? 's' : ''}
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
        <Slider
          value={priceRange}
          onChange={(_, newValue) => setPriceRange(newValue as number[])}
          valueLabelDisplay="auto"
          min={0}
          max={1000000}
          step={10000}
          sx={{ mb: 2 }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" color="text.secondary">
            €{priceRange[0].toLocaleString('en-US')}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            €{priceRange[1].toLocaleString('en-US')}
          </Typography>
        </Box>
      </Box>

      {/* Area Range */}
      <Box sx={{ mb: 3 }}>
        <Typography gutterBottom>Area (m²)</Typography>
        <Slider
          value={areaRange}
          onChange={(_, newValue) => setAreaRange(newValue as number[])}
          valueLabelDisplay="auto"
          min={0}
          max={500}
          step={10}
          sx={{ mb: 2 }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" color="text.secondary">
            {areaRange[0]} m²
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {areaRange[1]} m²
          </Typography>
        </Box>
      </Box>

      <Button
        variant="outlined"
        fullWidth
        onClick={clearFilters}
        sx={{ mb: 2 }}
      >
        Clear Filters
      </Button>
    </Paper>
  );

  return (
    <>
      <Head>
        <title>Real Estate - Kerko</title>
        <meta name="description" content="Find your perfect property on Kerko. Browse apartments, houses, and commercial properties across the Balkans." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
                🏠 Real Estate
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Find your perfect home, investment property, or commercial space across the Balkans.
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
                      {filteredListings.length} properties found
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
                {(selectedType || selectedBedrooms || selectedLocation || searchQuery || priceRange[0] > 0 || priceRange[1] < 1000000 || areaRange[0] > 0 || areaRange[1] < 500) && (
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Active filters:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedType && (
                        <Chip
                          label={`Type: ${selectedType}`}
                          onDelete={() => setSelectedType('')}
                          size="small"
                        />
                      )}
                      {selectedBedrooms && (
                        <Chip
                          label={`Bedrooms: ${selectedBedrooms}`}
                          onDelete={() => setSelectedBedrooms('')}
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
                      {searchQuery && (
                        <Chip
                          label={`Search: ${searchQuery}`}
                          onDelete={() => setSearchQuery('')}
                          size="small"
                        />
                      )}
                      {(priceRange[0] > 0 || priceRange[1] < 1000000) && (
                        <Chip
                          label={`Price: €${priceRange[0]} - €${priceRange[1]}`}
                          onDelete={() => setPriceRange([0, 1000000])}
                          size="small"
                        />
                      )}
                      {(areaRange[0] > 0 || areaRange[1] < 500) && (
                        <Chip
                          label={`Area: ${areaRange[0]} - ${areaRange[1]} m²`}
                          onDelete={() => setAreaRange([0, 500])}
                          size="small"
                        />
                      )}
                    </Box>
                  </Box>
                )}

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
                      No properties found
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Try adjusting your filters or search terms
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
        
        {/* AI Chatbot */}
        <ChatbotTrigger initialMessage="Help me find the perfect property" />
      </Box>
    </>
  );
};

export default RealEstatePage;
