import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Chip,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
} from '@mui/material';
import {
  Map as MapIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  LocationOn as LocationIcon,
  FilterList as FilterIcon,
  Refresh as RefreshIcon,
  Info as InfoIcon,
  AttachMoney as MoneyIcon,
  Home as HomeIcon,
  DirectionsCar as CarIcon,
  Work as WorkIcon,
  ShoppingCart as ShoppingIcon,
} from '@mui/icons-material';
import { useSearch } from '../contexts/SearchContext';
import listingsData from '../mock-data/listings.json';

interface HeatMapData {
  location: string;
  coordinates: { lat: number; lng: number };
  intensity: number;
  averagePrice: number;
  listingCount: number;
  trend: 'up' | 'down' | 'stable';
  category: string;
}

interface MarketHeatMapProps {
  category?: string;
  showFilters?: boolean;
  height?: number;
}

const MarketHeatMap: React.FC<MarketHeatMapProps> = ({
  category = 'all',
  showFilters = true,
  height = 500,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { updateFilters } = useSearch();
  
  const [viewMode, setViewMode] = useState<'heat' | 'clusters' | 'trends'>('heat');
  const [selectedCategory, setSelectedCategory] = useState(category);
  const [priceRange, setPriceRange] = useState<number[]>([0, 100000]);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [heatMapData, setHeatMapData] = useState<HeatMapData[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  // Mock coordinates for Balkan cities
  const cityCoordinates = {
    'Belgrade': { lat: 44.7866, lng: 20.4489 },
    'Zagreb': { lat: 45.8150, lng: 15.9819 },
    'Sarajevo': { lat: 43.8563, lng: 18.4131 },
    'Tirana': { lat: 41.3275, lng: 19.8187 },
    'Skopje': { lat: 41.9981, lng: 21.4254 },
    'Pristina': { lat: 42.6629, lng: 21.1655 },
    'Podgorica': { lat: 42.4304, lng: 19.2594 },
    'Ljubljana': { lat: 46.0569, lng: 14.5058 },
  };

  const categories = [
    { id: 'all', name: 'All Categories', icon: <FilterIcon /> },
    { id: 'cars', name: 'Cars', icon: <CarIcon /> },
    { id: 'real-estate', name: 'Real Estate', icon: <HomeIcon /> },
    { id: 'jobs', name: 'Jobs', icon: <WorkIcon /> },
    { id: 'marketplace', name: 'Marketplace', icon: <ShoppingIcon /> },
  ];

  useEffect(() => {
    generateHeatMapData();
  }, [selectedCategory, priceRange, timeRange]);

  const generateHeatMapData = () => {
    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const data: HeatMapData[] = [];
      
      Object.entries(cityCoordinates).forEach(([city, coords]) => {
        // Filter listings by category and location
        let cityListings = listingsData.listings.filter(listing => 
          listing.location.toLowerCase().includes(city.toLowerCase())
        );
        
        if (selectedCategory !== 'all') {
          cityListings = cityListings.filter(listing => 
            listing.category === selectedCategory
          );
        }
        
        // Filter by price range
        cityListings = cityListings.filter(listing => 
          listing.price >= priceRange[0] && listing.price <= priceRange[1]
        );
        
        if (cityListings.length > 0) {
          const averagePrice = cityListings.reduce((sum, listing) => sum + listing.price, 0) / cityListings.length;
          const intensity = Math.min(cityListings.length / 10, 1); // Normalize to 0-1
          const trend = Math.random() > 0.5 ? 'up' : Math.random() > 0.5 ? 'down' : 'stable';
          
          data.push({
            location: city,
            coordinates: coords,
            intensity,
            averagePrice,
            listingCount: cityListings.length,
            trend,
            category: selectedCategory,
          });
        }
      });
      
      setHeatMapData(data);
      setIsLoading(false);
    }, 1000);
  };

  const getIntensityColor = (intensity: number) => {
    const colors = [
      'rgba(255, 255, 255, 0.1)', // Very low
      'rgba(255, 255, 0, 0.3)',   // Low
      'rgba(255, 165, 0, 0.5)',   // Medium
      'rgba(255, 69, 0, 0.7)',    // High
      'rgba(255, 0, 0, 0.9)',     // Very high
    ];
    
    const index = Math.floor(intensity * (colors.length - 1));
    return colors[index];
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUpIcon color="success" fontSize="small" />;
      case 'down':
        return <TrendingDownIcon color="error" fontSize="small" />;
      default:
        return <TrendingUpIcon color="action" fontSize="small" />;
    }
  };

  const handleLocationClick = (location: string) => {
    setSelectedLocation(selectedLocation === location ? null : location);
    updateFilters({ location });
  };

  const handleRefresh = () => {
    generateHeatMapData();
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
            <MapIcon sx={{ mr: 1 }} />
            Market Heat Map
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Refresh data">
              <IconButton onClick={handleRefresh} size="small">
                <RefreshIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Market insights">
              <IconButton size="small">
                <InfoIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {showFilters && (
          <Box sx={{ mb: 3 }}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    label="Category"
                  >
                    {categories.map((cat) => (
                      <MenuItem key={cat.id} value={cat.id}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          {cat.icon}
                          <Typography sx={{ ml: 1 }}>{cat.name}</Typography>
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Time Range</InputLabel>
                  <Select
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value as any)}
                    label="Time Range"
                  >
                    <MenuItem value="7d">Last 7 days</MenuItem>
                    <MenuItem value="30d">Last 30 days</MenuItem>
                    <MenuItem value="90d">Last 90 days</MenuItem>
                    <MenuItem value="1y">Last year</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Price Range: {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()} EUR
                </Typography>
                <Slider
                  value={priceRange}
                  onChange={(_, newValue) => setPriceRange(newValue as number[])}
                  valueLabelDisplay="auto"
                  min={0}
                  max={200000}
                  step={1000}
                  valueLabelFormat={(value) => `${value.toLocaleString()} EUR`}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(_, newMode) => newMode && setViewMode(newMode)}
            size="small"
          >
            <ToggleButton value="heat">
              <MapIcon sx={{ mr: 1 }} />
              Heat Map
            </ToggleButton>
            <ToggleButton value="clusters">
              <LocationIcon sx={{ mr: 1 }} />
              Clusters
            </ToggleButton>
            <ToggleButton value="trends">
              <TrendingUpIcon sx={{ mr: 1 }} />
              Trends
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>

        {/* Map Container */}
        <Box
          ref={mapRef}
          sx={{
            height: height,
            width: '100%',
            position: 'relative',
            borderRadius: 2,
            overflow: 'hidden',
            bgcolor: 'grey.100',
            border: `1px solid ${theme.palette.divider}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isLoading ? (
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" color="text.secondary">
                Loading market data...
              </Typography>
            </Box>
          ) : (
            <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
              {/* Mock Map Background */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Typography variant="h4" color="text.secondary" sx={{ opacity: 0.3 }}>
                  🗺️ Interactive Map
                </Typography>
              </Box>

              {/* Heat Map Points */}
              {heatMapData.map((data, index) => (
                <Box
                  key={data.location}
                  sx={{
                    position: 'absolute',
                    left: `${20 + (index * 15)}%`,
                    top: `${30 + (index * 10)}%`,
                    transform: 'translate(-50%, -50%)',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translate(-50%, -50%) scale(1.2)',
                    },
                  }}
                  onClick={() => handleLocationClick(data.location)}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      bgcolor: getIntensityColor(data.intensity),
                      border: `3px solid ${selectedLocation === data.location ? theme.palette.primary.main : 'white'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: theme.shadows[4],
                      position: 'relative',
                    }}
                  >
                    <LocationIcon sx={{ color: 'white', fontSize: 20 }} />
                    
                    {/* Trend indicator */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: -5,
                        right: -5,
                        bgcolor: 'white',
                        borderRadius: '50%',
                        p: 0.5,
                        boxShadow: theme.shadows[2],
                      }}
                    >
                      {getTrendIcon(data.trend)}
                    </Box>
                  </Box>
                  
                  {/* Location label */}
                  <Typography
                    variant="caption"
                    sx={{
                      position: 'absolute',
                      top: 45,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      bgcolor: 'rgba(0,0,0,0.7)',
                      color: 'white',
                      px: 1,
                      py: 0.5,
                      borderRadius: 1,
                      whiteSpace: 'nowrap',
                      fontSize: '0.7rem',
                    }}
                  >
                    {data.location}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}
        </Box>

        {/* Location Details */}
        {selectedLocation && (
          <Paper sx={{ mt: 2, p: 2 }}>
            <Typography variant="h6" gutterBottom>
              {selectedLocation} Market Overview
            </Typography>
            {heatMapData
              .filter(data => data.location === selectedLocation)
              .map((data) => (
                <Grid container spacing={2} key={data.location}>
                  <Grid size={{ xs: 6, sm: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                        {data.listingCount}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Active Listings
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 6, sm: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" color="success.main" sx={{ fontWeight: 'bold' }}>
                        {data.averagePrice.toLocaleString()}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Avg Price (EUR)
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 6, sm: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" color="warning.main" sx={{ fontWeight: 'bold' }}>
                        {Math.round(data.intensity * 100)}%
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Market Activity
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 6, sm: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                        {getTrendIcon(data.trend)}
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Price Trend
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              ))}
          </Paper>
        )}

        {/* Market Insights */}
        <Paper sx={{ mt: 2, p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Market Insights
          </Typography>
          <List dense>
            <ListItem>
              <ListItemIcon>
                <TrendingUpIcon color="success" />
              </ListItemIcon>
              <ListItemText
                primary="Hot Markets"
                secondary="Belgrade and Zagreb show highest activity with 15+ new listings daily"
              />
            </ListItem>
            <Divider />
            <ListItem>
              <ListItemIcon>
                <MoneyIcon color="primary" />
              </ListItemIcon>
              <ListItemText
                primary="Price Trends"
                secondary="Real estate prices up 8% this month, car prices stable"
              />
            </ListItem>
            <Divider />
            <ListItem>
              <ListItemIcon>
                <LocationIcon color="secondary" />
              </ListItemIcon>
              <ListItemText
                primary="Emerging Markets"
                secondary="Sarajevo and Tirana showing 25% growth in marketplace activity"
              />
            </ListItem>
          </List>
        </Paper>
      </CardContent>
    </Card>
  );
};

export default MarketHeatMap;


