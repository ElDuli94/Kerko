import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Share as ShareIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ListingCard from '../components/ListingCard';
import { useUser } from '../contexts/UserContext';
import { useRouter } from 'next/router';

// Import mock data
import listingsData from '../mock-data/listings.json';

const FavoritesPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated, favorites, removeFromFavorites } = useUser();
  const router = useRouter();
  
  const [favoriteListings, setFavoriteListings] = useState<any[]>([]);

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (favorites.length > 0) {
      const listings = listingsData.listings.filter(listing => 
        favorites.includes(listing.id)
      );
      setFavoriteListings(listings);
    } else {
      setFavoriteListings([]);
    }
  }, [favorites]);

  const handleRemoveFavorite = (listingId: string) => {
    removeFromFavorites(listingId);
  };

  const handleShareFavorites = () => {
    const favoriteTitles = favoriteListings.map(listing => listing.title).join(', ');
    const shareText = `Check out my favorite listings on Kerko: ${favoriteTitles}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Favorite Listings',
        text: shareText,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(shareText);
    }
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <>
      <Head>
        <title>My Favorites - Kerko</title>
        <meta name="description" content="View and manage your favorite listings on Kerko." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
                ❤️ My Favorites
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Your saved listings and items you're interested in.
              </Typography>
            </Box>

            {/* Actions */}
            {favoriteListings.length > 0 && (
              <Paper sx={{ p: 2, mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body1">
                    {favoriteListings.length} favorite{favoriteListings.length !== 1 ? 's' : ''}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="outlined"
                      startIcon={<ShareIcon />}
                      onClick={handleShareFavorites}
                    >
                      Share
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => {
                        if (confirm('Are you sure you want to clear all favorites?')) {
                          favoriteListings.forEach(listing => removeFromFavorites(listing.id));
                        }
                      }}
                    >
                      Clear All
                    </Button>
                  </Box>
                </Box>
              </Paper>
            )}

            {/* Favorites Grid */}
            {favoriteListings.length > 0 ? (
              <Grid container spacing={3}>
                {favoriteListings.map((listing) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={listing.id}>
                    <Box sx={{ position: 'relative' }}>
                      <ListingCard listing={listing} />
                      <IconButton
                        onClick={() => handleRemoveFavorite(listing.id)}
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          bgcolor: 'rgba(255, 255, 255, 0.9)',
                          '&:hover': {
                            bgcolor: 'rgba(255, 255, 255, 1)',
                          },
                        }}
                      >
                        <DeleteIcon color="error" />
                      </IconButton>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                  No favorites yet
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Start browsing and save listings you like by clicking the heart icon
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => router.push('/marketplace')}
                >
                  Browse Listings
                </Button>
              </Box>
            )}
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default FavoritesPage;
