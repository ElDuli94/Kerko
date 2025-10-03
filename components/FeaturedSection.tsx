import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  Star as StarIcon,
  ArrowForward as ArrowForwardIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import EnhancedListingCard from './EnhancedListingCard';
import { useSearch } from '../contexts/SearchContext';

interface FeaturedSectionProps {
  title: string;
  subtitle?: string;
  listings: any[];
  category?: string;
  showViewAll?: boolean;
  maxItems?: number;
  refreshable?: boolean;
}

const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  title,
  subtitle,
  listings,
  category,
  showViewAll = true,
  maxItems = 8,
  refreshable = false,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { updateFilters } = useSearch();
  const [displayedListings, setDisplayedListings] = useState<any[]>([]);

  useEffect(() => {
    // Shuffle and limit listings
    const shuffled = [...listings].sort(() => Math.random() - 0.5);
    setDisplayedListings(shuffled.slice(0, maxItems));
  }, [listings, maxItems]);

  const handleRefresh = () => {
    const shuffled = [...listings].sort(() => Math.random() - 0.5);
    setDisplayedListings(shuffled.slice(0, maxItems));
  };

  const handleViewAll = () => {
    if (category) {
      updateFilters({ category });
      window.location.href = `/${category}`;
    } else {
      window.location.href = '/search';
    }
  };

  const handleFavorite = (listingId: string) => {
    console.log(`Added listing ${listingId} to favorites`);
    // In a real app, this would update the user's favorites
  };

  const handleShare = (listingId: string) => {
    console.log(`Shared listing ${listingId}`);
    // In a real app, this would trigger sharing functionality
  };

  if (displayedListings.length === 0) {
    return null;
  }

  return (
    <Box sx={{ py: 6, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mb: 4,
          flexWrap: 'wrap',
          gap: 2,
        }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <StarIcon sx={{ color: 'primary.main' }} />
              <Typography
                variant="h4"
                component="h2"
                sx={{ fontWeight: 'bold' }}
              >
                {title}
              </Typography>
              {refreshable && (
                <IconButton
                  onClick={handleRefresh}
                  size="small"
                  sx={{ ml: 1 }}
                >
                  <RefreshIcon />
                </IconButton>
              )}
            </Box>
            {subtitle && (
              <Typography variant="body1" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
          
          {showViewAll && (
            <Button
              variant="outlined"
              endIcon={<ArrowForwardIcon />}
              onClick={handleViewAll}
              sx={{
                textTransform: 'none',
                borderRadius: 2,
                px: 3,
                py: 1,
              }}
            >
              View All
            </Button>
          )}
        </Box>

        {/* Listings Grid */}
        <Grid container spacing={3}>
          {displayedListings.map((listing) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={listing.id}>
              <EnhancedListingCard
                listing={listing}
                onFavorite={handleFavorite}
                onShare={handleShare}
              />
            </Grid>
          ))}
        </Grid>

        {/* Show More Button for Mobile */}
        {isMobile && showViewAll && displayedListings.length >= maxItems && (
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={handleViewAll}
              sx={{
                textTransform: 'none',
                borderRadius: 2,
                px: 4,
                py: 1.5,
              }}
            >
              View All {title}
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default FeaturedSection;


