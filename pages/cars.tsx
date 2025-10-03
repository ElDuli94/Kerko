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

const CarsPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { currentFilters, updateFilters } = useSearch();
  
  const [listings, setListings] = useState<any[]>([]);
  const [filteredListings, setFilteredListings] = useState<any[]>([]);
  const [showFilters, setShowFilters] = useState(!isMobile);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState<number[]>([0, 100000]);
  const [mileageRange, setMileageRange] = useState<number[]>([0, 300000]);

  // Filter states
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedFuel, setSelectedFuel] = useState('');
  const [selectedTransmission, setSelectedTransmission] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const brands = ['BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Toyota', 'Honda', 'Ford', 'Opel', 'Peugeot', 'Renault'];
  const fuelTypes = ['Petrol', 'Diesel', 'Hybrid', 'Electric', 'LPG'];
  const transmissions = ['Manual', 'Automatic', 'Semi-automatic'];
  const locations = ['Belgrade', 'Zagreb', 'Sarajevo', 'Tirana', 'Skopje', 'Pristina'];
  const years = Array.from({ length: 30 }, (_, i) => 2024 - i);

  useEffect(() => {
    // Filter car listings
    const carListings = listingsData.listings.filter(
      listing => listing.category === 'cars'
    );
    setListings(carListings);
    setFilteredListings(carListings);
  }, []);

  useEffect(() => {
    // Apply filters
    let filtered = listings;

    if (selectedBrand) {
      filtered = filtered.filter(listing => 
        listing.specifications.brand === selectedBrand
      );
    }

    if (selectedModel) {
      filtered = filtered.filter(listing => 
        listing.specifications.model.toLowerCase().includes(selectedModel.toLowerCase())
      );
    }

    if (selectedYear) {
      filtered = filtered.filter(listing => 
        listing.specifications.year === parseInt(selectedYear)
      );
    }

    if (selectedFuel) {
      filtered = filtered.filter(listing => 
        listing.specifications.fuel === selectedFuel
      );
    }

    if (selectedTransmission) {
      filtered = filtered.filter(listing => 
        listing.specifications.transmission === selectedTransmission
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

    if (priceRange[0] > 0 || priceRange[1] < 100000) {
      filtered = filtered.filter(listing => 
        listing.price && listing.price >= priceRange[0] && listing.price <= priceRange[1]
      );
    }

    if (mileageRange[0] > 0 || mileageRange[1] < 300000) {
      filtered = filtered.filter(listing => 
        listing.specifications.mileage && 
        listing.specifications.mileage >= mileageRange[0] && 
        listing.specifications.mileage <= mileageRange[1]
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
  }, [listings, selectedBrand, selectedModel, selectedYear, selectedFuel, selectedTransmission, selectedLocation, searchQuery, priceRange, mileageRange, currentFilters.sortBy]);

  const clearFilters = () => {
    setSelectedBrand('');
    setSelectedModel('');
    setSelectedYear('');
    setSelectedFuel('');
    setSelectedTransmission('');
    setSelectedLocation('');
    setSearchQuery('');
    setPriceRange([0, 100000]);
    setMileageRange([0, 300000]);
    updateFilters({ sortBy: 'date_desc' });
  };

  const FilterPanel = () => (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <FilterIcon sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          Car Filters
        </Typography>
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        label="Search cars"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        sx={{ mb: 3 }}
      />

      {/* Brand */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Brand</InputLabel>
        <Select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          label="Brand"
        >
          <MenuItem value="">All Brands</MenuItem>
          {brands.map((brand) => (
            <MenuItem key={brand} value={brand}>
              {brand}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Model */}
      <TextField
        fullWidth
        label="Model"
        value={selectedModel}
        onChange={(e) => setSelectedModel(e.target.value)}
        sx={{ mb: 3 }}
      />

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
            <MenuItem key={year} value={year}>
              {year}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Fuel Type */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Fuel Type</InputLabel>
        <Select
          value={selectedFuel}
          onChange={(e) => setSelectedFuel(e.target.value)}
          label="Fuel Type"
        >
          <MenuItem value="">All Fuel Types</MenuItem>
          {fuelTypes.map((fuel) => (
            <MenuItem key={fuel} value={fuel}>
              {fuel}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Transmission */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Transmission</InputLabel>
        <Select
          value={selectedTransmission}
          onChange={(e) => setSelectedTransmission(e.target.value)}
          label="Transmission"
        >
          <MenuItem value="">All Transmissions</MenuItem>
          {transmissions.map((transmission) => (
            <MenuItem key={transmission} value={transmission}>
              {transmission}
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
          max={100000}
          step={500}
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

      {/* Mileage Range */}
      <Box sx={{ mb: 3 }}>
        <Typography gutterBottom>Mileage (km)</Typography>
        <Slider
          value={mileageRange}
          onChange={(_, newValue) => setMileageRange(newValue as number[])}
          valueLabelDisplay="auto"
          min={0}
          max={300000}
          step={1000}
          sx={{ mb: 2 }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" color="text.secondary">
            {mileageRange[0].toLocaleString('en-US')} km
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {mileageRange[1].toLocaleString('en-US')} km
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
        <title>Cars - Kerko</title>
        <meta name="description" content="Find your perfect car on Kerko. Browse thousands of cars from all over the Balkans." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
                🚗 Cars
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Find your perfect car from thousands of listings across the Balkans.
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
                      {filteredListings.length} cars found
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
                {(selectedBrand || selectedModel || selectedYear || selectedFuel || selectedTransmission || selectedLocation || searchQuery || priceRange[0] > 0 || priceRange[1] < 100000 || mileageRange[0] > 0 || mileageRange[1] < 300000) && (
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Active filters:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedBrand && (
                        <Chip
                          label={`Brand: ${selectedBrand}`}
                          onDelete={() => setSelectedBrand('')}
                          size="small"
                        />
                      )}
                      {selectedModel && (
                        <Chip
                          label={`Model: ${selectedModel}`}
                          onDelete={() => setSelectedModel('')}
                          size="small"
                        />
                      )}
                      {selectedYear && (
                        <Chip
                          label={`Year: ${selectedYear}`}
                          onDelete={() => setSelectedYear('')}
                          size="small"
                        />
                      )}
                      {selectedFuel && (
                        <Chip
                          label={`Fuel: ${selectedFuel}`}
                          onDelete={() => setSelectedFuel('')}
                          size="small"
                        />
                      )}
                      {selectedTransmission && (
                        <Chip
                          label={`Transmission: ${selectedTransmission}`}
                          onDelete={() => setSelectedTransmission('')}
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
                      {(priceRange[0] > 0 || priceRange[1] < 100000) && (
                        <Chip
                          label={`Price: €${priceRange[0]} - €${priceRange[1]}`}
                          onDelete={() => setPriceRange([0, 100000])}
                          size="small"
                        />
                      )}
                      {(mileageRange[0] > 0 || mileageRange[1] < 300000) && (
                        <Chip
                          label={`Mileage: ${mileageRange[0]} - ${mileageRange[1]} km`}
                          onDelete={() => setMileageRange([0, 300000])}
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
                      No cars found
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
        <ChatbotTrigger initialMessage="Help me find the perfect car" />
      </Box>
    </>
  );
};

export default CarsPage;
