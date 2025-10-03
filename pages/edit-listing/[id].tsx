import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Save as SaveIcon,
  Delete as DeleteIcon,
  ArrowBack as BackIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import { useForm, Controller } from 'react-hook-form';
import { useUser } from '../../contexts/UserContext';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// Import mock data
import listingsData from '../../mock-data/listings.json';
import categoriesData from '../../mock-data/categories.json';

interface ListingForm {
  title: string;
  description: string;
  category: string;
  subcategory: string;
  price: number;
  currency: string;
  location: string;
  condition: string;
}

const EditListingPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  
  const [listing, setListing] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (id) {
      // Find the listing by ID
      const foundListing = listingsData.listings.find(l => l.id === id);
      if (foundListing) {
        setListing(foundListing);
        setValue('title', foundListing.title);
        setValue('description', foundListing.description);
        setValue('category', foundListing.category);
        setValue('subcategory', foundListing.subcategory || '');
        setValue('price', foundListing.price || 0);
        setValue('currency', foundListing.currency || 'EUR');
        setValue('location', foundListing.location);
        setValue('condition', (foundListing as any).condition || 'Good');
      }
      setLoading(false);
    }
  }, [id]);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<ListingForm>({
    defaultValues: {
      title: '',
      description: '',
      category: '',
      subcategory: '',
      price: 0,
      currency: 'EUR',
      location: '',
      condition: 'Good',
    },
  });

  const conditions = ['New', 'Like new', 'Good', 'Fair', 'Poor'];
  const currencies = ['EUR', 'USD', 'RSD', 'HRK', 'BAM', 'ALL', 'MKD'];
  const locations = ['Belgrade', 'Zagreb', 'Sarajevo', 'Tirana', 'Skopje', 'Pristina'];

  const getSubcategories = (categoryId: string) => {
    const category = categoriesData.categories.find(c => c.id === categoryId);
    return category?.subcategories || [];
  };

  const onSubmit = (data: ListingForm) => {
    // Here you would typically update the listing in your backend
    console.log('Updated listing data:', data);
    
    // Mock success - redirect to the listing
    router.push(`/${data.category}/${id}`);
  };

  const handleDelete = () => {
    // Here you would typically delete the listing from your backend
    console.log('Deleting listing:', id);
    
    // Mock success - redirect to my listings
    router.push('/my-listings');
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  if (!listing) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <Typography>Listing not found</Typography>
      </Box>
    );
  }

  return (
    <>
      <Head>
        <title>Edit Listing - Kerko</title>
        <meta name="description" content="Edit your listing on Kerko marketplace." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="md">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <IconButton onClick={() => router.back()} sx={{ mr: 2 }}>
                  <BackIcon />
                </IconButton>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                  Edit Listing
                </Typography>
              </Box>
              <Typography variant="body1" color="text.secondary">
                Update your listing information.
              </Typography>
            </Box>

            <Paper sx={{ p: 4 }}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={3}>
                  {/* Basic Information */}
                  <Grid size={{ xs: 12 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                      Basic Information
                    </Typography>
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Controller
                      name="title"
                      control={control}
                      rules={{ required: 'Title is required' }}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Title"
                          error={!!errors.title}
                          helperText={errors.title?.message}
                          placeholder="Enter a descriptive title for your listing"
                        />
                      )}
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Controller
                      name="description"
                      control={control}
                      rules={{ required: 'Description is required' }}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          multiline
                          rows={4}
                          label="Description"
                          error={!!errors.description}
                          helperText={errors.description?.message}
                          placeholder="Describe your item in detail..."
                        />
                      )}
                    />
                  </Grid>

                  {/* Category and Subcategory */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth error={!!errors.category}>
                      <InputLabel>Category</InputLabel>
                      <Controller
                        name="category"
                        control={control}
                        rules={{ required: 'Category is required' }}
                        render={({ field }) => (
                          <Select
                            {...field}
                            label="Category"
                          >
                            {categoriesData.categories.map((category) => (
                              <MenuItem key={category.id} value={category.id}>
                                {category.icon} {category.name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                    </FormControl>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel>Subcategory</InputLabel>
                      <Controller
                        name="subcategory"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            label="Subcategory"
                          >
                            {getSubcategories(listing.category).map((sub) => (
                              <MenuItem key={sub.id} value={sub.id}>
                                {sub.name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                    </FormControl>
                  </Grid>

                  {/* Price and Location */}
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Controller
                      name="price"
                      control={control}
                      rules={{ required: 'Price is required', min: 0 }}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          type="number"
                          label="Price"
                          error={!!errors.price}
                          helperText={errors.price?.message}
                        />
                      )}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 4 }}>
                    <FormControl fullWidth>
                      <InputLabel>Currency</InputLabel>
                      <Controller
                        name="currency"
                        control={control}
                        render={({ field }) => (
                          <Select {...field} label="Currency">
                            {currencies.map((currency) => (
                              <MenuItem key={currency} value={currency}>
                                {currency}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                    </FormControl>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 4 }}>
                    <FormControl fullWidth>
                      <InputLabel>Location</InputLabel>
                      <Controller
                        name="location"
                        control={control}
                        rules={{ required: 'Location is required' }}
                        render={({ field }) => (
                          <Select
                            {...field}
                            label="Location"
                            error={!!errors.location}
                          >
                            {locations.map((location) => (
                              <MenuItem key={location} value={location}>
                                {location}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                    </FormControl>
                  </Grid>

                  {/* Condition */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel>Condition</InputLabel>
                      <Controller
                        name="condition"
                        control={control}
                        render={({ field }) => (
                          <Select {...field} label="Condition">
                            {conditions.map((condition) => (
                              <MenuItem key={condition} value={condition}>
                                {condition}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                    </FormControl>
                  </Grid>

                  {/* Submit Buttons */}
                  <Grid size={{ xs: 12 }}>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                      <Button
                        variant="outlined"
                        color="error"
                        startIcon={<DeleteIcon />}
                        onClick={handleDelete}
                      >
                        Delete Listing
                      </Button>
                      <Button
                        variant="outlined"
                        onClick={() => router.back()}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        variant="contained"
                        startIcon={<SaveIcon />}
                        size="large"
                      >
                        Save Changes
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default EditListingPage;
