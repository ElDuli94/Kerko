import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  MoreVert as MoreVertIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import { useUser } from '../contexts/UserContext';
import { useRouter } from 'next/router';
import ListingCard from '../components/ListingCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Import mock data
import listingsData from '../mock-data/listings.json';

const MyListingsPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const router = useRouter();
  
  const [listings, setListings] = useState<any[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [listingToDelete, setListingToDelete] = useState<string | null>(null);

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (user) {
      // Filter listings by current user
      const userListings = listingsData.listings.filter(
        listing => listing.seller.id === user.id
      );
      setListings(userListings);
    }
  }, [user]);

  const handleCreateListing = () => {
    router.push('/create-listing');
  };

  const handleEditListing = (listingId: string) => {
    router.push(`/edit-listing/${listingId}`);
  };

  const handleViewListing = (listingId: string) => {
    const listing = listings.find(l => l.id === listingId);
    if (listing) {
      router.push(`/${listing.category}/${listingId}`);
    }
  };

  const handleDeleteListing = (listingId: string) => {
    setListingToDelete(listingId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (listingToDelete) {
      // Here you would typically delete from backend
      setListings(prev => prev.filter(l => l.id !== listingToDelete));
      setDeleteDialogOpen(false);
      setListingToDelete(null);
    }
  };

  const getStatusChip = (listing: any) => {
    if (listing.featured) {
      return <Chip label="Featured" color="primary" size="small" />;
    }
    if (new Date(listing.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)) {
      return <Chip label="New" color="success" size="small" />;
    }
    return <Chip label="Active" color="default" size="small" />;
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <>
      <Head>
        <title>My Listings - Kerko</title>
        <meta name="description" content="Manage your listings on Kerko marketplace." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                  My Listings
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={handleCreateListing}
                  size="large"
                >
                  Create New Listing
                </Button>
              </Box>
              <Typography variant="body1" color="text.secondary">
                Manage your listings and track their performance.
              </Typography>
            </Box>

            {/* Stats */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                    {listings.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Listings
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" color="success.main" sx={{ fontWeight: 'bold' }}>
                    {listings.filter(l => l.featured).length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Featured
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" color="info.main" sx={{ fontWeight: 'bold' }}>
                    {listings.reduce((sum, l) => sum + l.views, 0)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Views
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" color="warning.main" sx={{ fontWeight: 'bold' }}>
                    {listings.filter(l => new Date(l.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    This Week
                  </Typography>
                </Paper>
              </Grid>
            </Grid>

            {/* Listings */}
            {listings.length > 0 ? (
              <Grid container spacing={3}>
                {listings.map((listing) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={listing.id}>
                    <Paper sx={{ position: 'relative', overflow: 'hidden' }}>
                      {/* Status and Actions */}
                      <Box sx={{ 
                        position: 'absolute', 
                        top: 8, 
                        left: 8, 
                        right: 8, 
                        zIndex: 1,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        {getStatusChip(listing)}
                        <IconButton size="small" sx={{ bgcolor: 'rgba(255, 255, 255, 0.9)' }}>
                          <MoreVertIcon />
                        </IconButton>
                      </Box>

                      <ListingCard listing={listing} />

                      {/* Action Buttons */}
                      <Box sx={{ p: 2, display: 'flex', gap: 1 }}>
                        <Button
                          size="small"
                          startIcon={<VisibilityIcon />}
                          onClick={() => handleViewListing(listing.id)}
                          sx={{ flex: 1 }}
                        >
                          View
                        </Button>
                        <Button
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => handleEditListing(listing.id)}
                          variant="outlined"
                          sx={{ flex: 1 }}
                        >
                          Edit
                        </Button>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDeleteListing(listing.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                  No listings yet
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Start selling by creating your first listing
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={handleCreateListing}
                  size="large"
                >
                  Create Your First Listing
                </Button>
              </Box>
            )}
          </Container>
        </Box>
        
        <Footer />

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
          <DialogTitle>Delete Listing</DialogTitle>
          <DialogContent>
            <Typography>
              Are you sure you want to delete this listing? This action cannot be undone.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
            <Button onClick={confirmDelete} color="error" variant="contained">
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </>
  );
};

export default MyListingsPage;
