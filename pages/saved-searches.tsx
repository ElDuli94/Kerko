import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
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
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  PlayArrow as RunIcon,
  Add as AddIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import { useUser } from '../contexts/UserContext';
import { useRouter } from 'next/router';
import { useSearch } from '../contexts/SearchContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface SavedSearch {
  id: string;
  name: string;
  query: string;
  filters: {
    category?: string;
    location?: string;
    priceMin?: number;
    priceMax?: number;
    condition?: string;
    sortBy?: string;
  };
  lastRun: string;
  resultCount: number;
  notifications: boolean;
}

const SavedSearchesPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const router = useRouter();
  const { updateFilters } = useSearch();
  
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [searchToEdit, setSearchToEdit] = useState<SavedSearch | null>(null);
  const [searchToDelete, setSearchToDelete] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    query: '',
    notifications: false,
  });

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    // Mock saved searches data
    const mockSearches: SavedSearch[] = [
      {
        id: '1',
        name: 'BMW X5 under €50k',
        query: 'BMW X5',
        filters: {
          category: 'cars',
          priceMax: 50000,
          sortBy: 'price_asc',
        },
        lastRun: '2024-01-15T10:30:00Z',
        resultCount: 12,
        notifications: true,
      },
      {
        id: '2',
        name: 'Apartments in Zagreb center',
        query: 'apartment Zagreb',
        filters: {
          category: 'real-estate',
          location: 'Zagreb',
          priceMin: 100000,
          priceMax: 300000,
          sortBy: 'price_asc',
        },
        lastRun: '2024-01-14T16:45:00Z',
        resultCount: 8,
        notifications: false,
      },
      {
        id: '3',
        name: 'iPhone 14 Pro Max',
        query: 'iPhone 14 Pro Max',
        filters: {
          category: 'marketplace',
          condition: 'New',
          sortBy: 'date_desc',
        },
        lastRun: '2024-01-13T09:15:00Z',
        resultCount: 5,
        notifications: true,
      },
      {
        id: '4',
        name: 'IT Jobs Belgrade',
        query: 'IT developer',
        filters: {
          category: 'jobs',
          location: 'Belgrade',
          sortBy: 'date_desc',
        },
        lastRun: '2024-01-12T14:20:00Z',
        resultCount: 23,
        notifications: true,
      },
      {
        id: '5',
        name: 'Motorcycles under €10k',
        query: 'motorcycle',
        filters: {
          category: 'motorcycles',
          priceMax: 10000,
          sortBy: 'price_asc',
        },
        lastRun: '2024-01-11T11:30:00Z',
        resultCount: 18,
        notifications: false,
      },
    ];
    
    setSavedSearches(mockSearches);
  }, []);

  const handleRunSearch = (search: SavedSearch) => {
    // Apply filters and navigate to search results
    updateFilters({
      searchQuery: search.query,
      ...search.filters,
      sortBy: search.filters.sortBy as any,
    });
    router.push(`/search?q=${encodeURIComponent(search.query)}`);
  };

  const handleEditSearch = (search: SavedSearch) => {
    setSearchToEdit(search);
    setEditForm({
      name: search.name,
      query: search.query,
      notifications: search.notifications,
    });
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (searchToEdit) {
      setSavedSearches(prev => 
        prev.map(s => 
          s.id === searchToEdit.id 
            ? { ...s, ...editForm, lastRun: new Date().toISOString() }
            : s
        )
      );
      setEditDialogOpen(false);
      setSearchToEdit(null);
    }
  };

  const handleDeleteSearch = (searchId: string) => {
    setSearchToDelete(searchId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (searchToDelete) {
      setSavedSearches(prev => prev.filter(s => s.id !== searchToDelete));
      setDeleteDialogOpen(false);
      setSearchToDelete(null);
    }
  };

  const getFilterChips = (filters: SavedSearch['filters']) => {
    const chips = [];
    
    if (filters.category) {
      chips.push({ label: `Category: ${filters.category}`, color: 'primary' });
    }
    if (filters.location) {
      chips.push({ label: `Location: ${filters.location}`, color: 'secondary' });
    }
    if (filters.priceMin || filters.priceMax) {
      const priceRange = `€${filters.priceMin || 0} - €${filters.priceMax || '∞'}`;
      chips.push({ label: `Price: ${priceRange}`, color: 'success' });
    }
    if (filters.condition) {
      chips.push({ label: `Condition: ${filters.condition}`, color: 'warning' });
    }
    
    return chips;
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Saved Searches - Kerko</title>
        <meta name="description" content="Manage your saved searches on Kerko marketplace." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                  Saved Searches
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => router.push('/search')}
                  size="large"
                >
                  Create New Search
                </Button>
              </Box>
              <Typography variant="body1" color="text.secondary">
                Save your searches and get notified when new items match your criteria.
              </Typography>
            </Box>

            {/* Stats */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                    {savedSearches.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Searches
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" color="success.main" sx={{ fontWeight: 'bold' }}>
                    {savedSearches.filter(s => s.notifications).length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    With Notifications
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" color="info.main" sx={{ fontWeight: 'bold' }}>
                    {savedSearches.reduce((sum, s) => sum + s.resultCount, 0)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Results
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" color="warning.main" sx={{ fontWeight: 'bold' }}>
                    {savedSearches.filter(s => new Date(s.lastRun) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Run This Week
                  </Typography>
                </Paper>
              </Grid>
            </Grid>

            {/* Saved Searches */}
            {savedSearches.length > 0 ? (
              <Grid container spacing={3}>
                {savedSearches.map((search) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={search.id}>
                    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                          <Typography variant="h6" sx={{ fontWeight: 'bold', flexGrow: 1 }}>
                            {search.name}
                          </Typography>
                          {search.notifications && (
                            <Chip label="Notifications" color="primary" size="small" />
                          )}
                        </Box>
                        
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          "{search.query}"
                        </Typography>

                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            Filters:
                          </Typography>
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                            {getFilterChips(search.filters).map((chip, index) => (
                              <Chip
                                key={index}
                                label={chip.label}
                                color={chip.color as any}
                                size="small"
                              />
                            ))}
                          </Box>
                        </Box>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" color="text.secondary">
                            {search.resultCount} results
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Last run: {new Date(search.lastRun).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </CardContent>

                      <CardActions sx={{ p: 2, pt: 0 }}>
                        <Button
                          size="small"
                          startIcon={<RunIcon />}
                          onClick={() => handleRunSearch(search)}
                          sx={{ flex: 1 }}
                        >
                          Run Search
                        </Button>
                        <IconButton
                          size="small"
                          onClick={() => handleEditSearch(search)}
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDeleteSearch(search.id)}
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
                <SearchIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                  No saved searches yet
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Save your searches to get notified when new items match your criteria
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => router.push('/search')}
                  size="large"
                >
                  Create Your First Search
                </Button>
              </Box>
            )}
          </Container>
        </Box>
        
        <Footer />

        {/* Edit Dialog */}
        <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Edit Saved Search</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              label="Search Name"
              value={editForm.name}
              onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
              sx={{ mb: 2, mt: 1 }}
            />
            <TextField
              fullWidth
              label="Search Query"
              value={editForm.query}
              onChange={(e) => setEditForm(prev => ({ ...prev, query: e.target.value }))}
              sx={{ mb: 2 }}
            />
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                id="notifications"
                checked={editForm.notifications}
                onChange={(e) => setEditForm(prev => ({ ...prev, notifications: e.target.checked }))}
              />
              <label htmlFor="notifications" style={{ marginLeft: 8 }}>
                <Typography variant="body2">
                  Get notifications for new results
                </Typography>
              </label>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveEdit} variant="contained">
              Save Changes
            </Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
          <DialogTitle>Delete Saved Search</DialogTitle>
          <DialogContent>
            <Typography>
              Are you sure you want to delete this saved search? This action cannot be undone.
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

export default SavedSearchesPage;
