import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Avatar,
  Button,
  Tabs,
  Tab,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Edit as EditIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  Favorite as FavoriteIcon,
  Message as MessageIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import { useUser } from '../contexts/UserContext';
import { useRouter } from 'next/router';
import ListingCard from '../components/ListingCard';

// Import mock data
import listingsData from '../mock-data/listings.json';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const ProfilePage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated, updateProfile } = useUser();
  const router = useRouter();
  
  const [tabValue, setTabValue] = useState(0);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
  });

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return null;
  }

  // Mock user listings and favorites
  const userListings = listingsData.listings.filter(listing => listing.seller.id === user.id);
  const favoriteListings = listingsData.listings.filter(listing => 
    ['1', '3', '6'].includes(listing.id) // Mock favorite IDs
  );

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleEditProfile = () => {
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      location: user.location || '',
    });
    setEditDialogOpen(true);
  };

  const handleSaveProfile = () => {
    updateProfile(editForm);
    setEditDialogOpen(false);
  };

  const handleDeleteListing = (listingId: string) => {
    // Mock delete functionality
    console.log('Delete listing:', listingId);
  };

  const handleEditListing = (listingId: string) => {
    // Navigate to edit listing page
    router.push(`/edit-listing/${listingId}`);
  };

  return (
    <>
      <Head>
        <title>My Profile - Kerko</title>
        <meta name="description" content="Manage your Kerko profile, listings, and preferences." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Header */}
        <Box
          sx={{
            bgcolor: 'primary.main',
            color: 'white',
            py: 6,
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={3} alignItems="center">
              <Grid size={{ xs: 12, sm: 'auto' }}>
                <Avatar
                  sx={{
                    width: 120,
                    height: 120,
                    bgcolor: 'white',
                    color: 'primary.main',
                    fontSize: '3rem',
                    fontWeight: 'bold',
                  }}
                >
                  {user.name.charAt(0)}
                </Avatar>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {user.name}
                  </Typography>
                  <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                    {user.email}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip
                      label={`${userListings.length} Listings`}
                      variant="outlined"
                      sx={{ color: 'white', borderColor: 'white' }}
                    />
                    <Chip
                      label={`${favoriteListings.length} Favorites`}
                      variant="outlined"
                      sx={{ color: 'white', borderColor: 'white' }}
                    />
                    {user.verified && (
                      <Chip
                        label="Verified"
                        color="success"
                        variant="outlined"
                        sx={{ color: 'white', borderColor: 'white' }}
                      />
                    )}
                  </Box>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 'auto' }}>
                <Button
                  variant="contained"
                  startIcon={<EditIcon />}
                  onClick={handleEditProfile}
                  sx={{
                    bgcolor: 'white',
                    color: 'primary.main',
                    '&:hover': { bgcolor: 'grey.100' },
                  }}
                >
                  Edit Profile
                </Button>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Main Content */}
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            <Paper sx={{ mb: 3 }}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                variant={isMobile ? 'scrollable' : 'standard'}
                scrollButtons="auto"
                sx={{ borderBottom: 1, borderColor: 'divider' }}
              >
                <Tab label="My Listings" />
                <Tab label="Favorites" />
                <Tab label="Messages" />
                <Tab label="Settings" />
              </Tabs>

              {/* My Listings Tab */}
              <TabPanel value={tabValue} index={0}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    My Listings ({userListings.length})
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => router.push('/create-listing')}
                  >
                    Create New Listing
                  </Button>
                </Box>

                {userListings.length > 0 ? (
                  <Grid container spacing={3}>
                    {userListings.map((listing) => (
                      <Grid size={{ xs: 12, sm: 6, md: 4 }} key={listing.id}>
                        <Card>
                          <CardContent>
                            <ListingCard listing={listing} />
                          </CardContent>
                          <CardActions>
                            <Button
                              size="small"
                              startIcon={<EditIcon />}
                              onClick={() => handleEditListing(listing.id)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="small"
                              startIcon={<VisibilityIcon />}
                              onClick={() => router.push(`/${listing.category}/${listing.id}`)}
                            >
                              View
                            </Button>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleDeleteListing(listing.id)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </CardActions>
                        </Card>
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
                      onClick={() => router.push('/create-listing')}
                    >
                      Create Your First Listing
                    </Button>
                  </Box>
                )}
              </TabPanel>

              {/* Favorites Tab */}
              <TabPanel value={tabValue} index={1}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                  Favorite Listings ({favoriteListings.length})
                </Typography>

                {favoriteListings.length > 0 ? (
                  <Grid container spacing={3}>
                    {favoriteListings.map((listing) => (
                      <Grid size={{ xs: 12, sm: 6, md: 4 }} key={listing.id}>
                        <ListingCard listing={listing} />
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                      No favorites yet
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Start browsing and save listings you like
                    </Typography>
                  </Box>
                )}
              </TabPanel>

              {/* Messages Tab */}
              <TabPanel value={tabValue} index={2}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                  Messages
                </Typography>
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <MessageIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                    No messages yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Messages from potential buyers will appear here
                  </Typography>
                </Box>
              </TabPanel>

              {/* Settings Tab */}
              <TabPanel value={tabValue} index={3}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                  Account Settings
                </Typography>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                        Profile Information
                      </Typography>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Name
                        </Typography>
                        <Typography variant="body1">
                          {user.name}
                        </Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Email
                        </Typography>
                        <Typography variant="body1">
                          {user.email}
                        </Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Phone
                        </Typography>
                        <Typography variant="body1">
                          {user.phone || 'Not provided'}
                        </Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Location
                        </Typography>
                        <Typography variant="body1">
                          {user.location || 'Not provided'}
                        </Typography>
                      </Box>
                      <Button
                        variant="outlined"
                        startIcon={<EditIcon />}
                        onClick={handleEditProfile}
                      >
                        Edit Profile
                      </Button>
                    </Paper>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                        Preferences
                      </Typography>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Email Notifications
                        </Typography>
                        <Typography variant="body1">
                          Enabled
                        </Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Language
                        </Typography>
                        <Typography variant="body1">
                          English
                        </Typography>
                      </Box>
                      <Button
                        variant="outlined"
                        startIcon={<SettingsIcon />}
                      >
                        Manage Preferences
                      </Button>
                    </Paper>
                  </Grid>
                </Grid>
              </TabPanel>
            </Paper>
          </Container>
        </Box>
      </Box>

      {/* Edit Profile Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Profile</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Name"
            value={editForm.name}
            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
            sx={{ mb: 2, mt: 1 }}
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={editForm.email}
            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Phone"
            value={editForm.phone}
            onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Location"
            value={editForm.location}
            onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveProfile} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ProfilePage;
