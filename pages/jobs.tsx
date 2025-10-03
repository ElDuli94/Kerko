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
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  FilterList as FilterIcon,
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
  Work as WorkIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ListingCard from '../components/ListingCard';
import ChatbotTrigger from '../components/ChatbotTrigger';
import { useSearch } from '../contexts/SearchContext';

// Import mock data
import listingsData from '../mock-data/listings.json';

const JobsPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { currentFilters, updateFilters } = useSearch();
  
  const [listings, setListings] = useState<any[]>([]);
  const [filteredListings, setFilteredListings] = useState<any[]>([]);
  const [showFilters, setShowFilters] = useState(!isMobile);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedRemote, setSelectedRemote] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const jobCategories = ['IT & Technology', 'Finance & Banking', 'Healthcare', 'Education', 'Sales & Marketing', 'Construction'];
  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];
  const locations = ['Belgrade', 'Zagreb', 'Sarajevo', 'Tirana', 'Skopje', 'Pristina', 'Remote'];
  const remoteOptions = ['Remote', 'Hybrid', 'On-site'];

  useEffect(() => {
    // Filter job listings
    const jobListings = listingsData.listings.filter(
      listing => listing.category === 'jobs'
    );
    setListings(jobListings);
    setFilteredListings(jobListings);
  }, []);

  useEffect(() => {
    // Apply filters
    let filtered = listings;

    if (selectedCategory) {
      filtered = filtered.filter(listing => 
        listing.subcategory.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    if (selectedType) {
      filtered = filtered.filter(listing => 
        listing.specifications.type === selectedType
      );
    }

    if (selectedLocation) {
      filtered = filtered.filter(listing => 
        listing.location.includes(selectedLocation)
      );
    }

    if (selectedRemote) {
      filtered = filtered.filter(listing => 
        listing.specifications.remote === (selectedRemote === 'Remote')
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(listing => 
        listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sorting
    switch (currentFilters.sortBy) {
      case 'date_desc':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'date_asc':
        filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'relevance':
        // Sort by relevance (could be based on matching criteria)
        break;
    }

    setFilteredListings(filtered);
  }, [listings, selectedCategory, selectedType, selectedLocation, selectedRemote, searchQuery, currentFilters.sortBy]);

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedType('');
    setSelectedLocation('');
    setSelectedRemote('');
    setSearchQuery('');
    updateFilters({ sortBy: 'date_desc' });
  };

  const FilterPanel = () => (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <FilterIcon sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          Job Filters
        </Typography>
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        label="Search jobs"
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
          {jobCategories.map((category) => (
            <MenuItem key={category} value={category}>
              {category}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Job Type */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Job Type</InputLabel>
        <Select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          label="Job Type"
        >
          <MenuItem value="">All Types</MenuItem>
          {jobTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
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

      {/* Remote Work */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Work Arrangement</InputLabel>
        <Select
          value={selectedRemote}
          onChange={(e) => setSelectedRemote(e.target.value)}
          label="Work Arrangement"
        >
          <MenuItem value="">All Arrangements</MenuItem>
          {remoteOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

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
        <title>Jobs - Kerko</title>
        <meta name="description" content="Find your next career opportunity on Kerko. Browse thousands of jobs across the Balkans." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
                💼 Jobs
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Discover exciting career opportunities across the Balkans. From tech startups to established companies.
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
                      {filteredListings.length} jobs found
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
                {(selectedCategory || selectedType || selectedLocation || selectedRemote || searchQuery) && (
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Active filters:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedCategory && (
                        <Chip
                          label={`Category: ${selectedCategory}`}
                          onDelete={() => setSelectedCategory('')}
                          size="small"
                        />
                      )}
                      {selectedType && (
                        <Chip
                          label={`Type: ${selectedType}`}
                          onDelete={() => setSelectedType('')}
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
                      {selectedRemote && (
                        <Chip
                          label={`Work: ${selectedRemote}`}
                          onDelete={() => setSelectedRemote('')}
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
                      No jobs found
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
        <ChatbotTrigger initialMessage="Help me find the perfect job" />
      </Box>
    </>
  );
};

export default JobsPage;
