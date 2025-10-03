import React, { useState } from 'react';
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
  Chip,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  CloudUpload as UploadIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import { useForm, Controller } from 'react-hook-form';
import { useUser } from '../contexts/UserContext';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Import mock data
import categoriesData from '../mock-data/categories.json';

interface ListingForm {
  title: string;
  description: string;
  category: string;
  subcategory: string;
  price: number;
  currency: string;
  location: string;
  condition: string;
  images: string[];
  specifications: Record<string, any>;
}

const CreateListingPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const router = useRouter();
  
  const [selectedCategory, setSelectedCategory] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [specifications, setSpecifications] = useState<Record<string, any>>({});

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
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
      images: [],
      specifications: {},
    },
  });

  const watchedCategory = watch('category');

  const conditions = ['New', 'Like new', 'Good', 'Fair', 'Poor'];
  const currencies = ['EUR', 'USD', 'RSD', 'HRK', 'BAM', 'ALL', 'MKD'];
  const locations = ['Belgrade', 'Zagreb', 'Sarajevo', 'Tirana', 'Skopje', 'Pristina'];

  const getSubcategories = (categoryId: string) => {
    const category = categoriesData.categories.find(c => c.id === categoryId);
    return category?.subcategories || [];
  };

  const getCategorySpecifications = (categoryId: string) => {
    const specs: Record<string, any> = {};
    
    switch (categoryId) {
      case 'cars':
        specs.brand = '';
        specs.model = '';
        specs.year = '';
        specs.mileage = '';
        specs.fuel = '';
        specs.transmission = '';
        specs.engine = '';
        specs.color = '';
        specs.owners = '';
        break;
      case 'real-estate':
        specs.type = '';
        specs.bedrooms = '';
        specs.bathrooms = '';
        specs.area = '';
        specs.floor = '';
        specs.yearBuilt = '';
        specs.furnished = '';
        specs.parking = false;
        specs.elevator = false;
        specs.balcony = false;
        break;
      case 'jobs':
        specs.type = '';
        specs.experience = '';
        specs.remote = false;
        specs.salary = '';
        specs.benefits = [];
        specs.requirements = [];
        break;
      case 'motorcycles':
        specs.brand = '';
        specs.model = '';
        specs.year = '';
        specs.mileage = '';
        specs.engine = '';
        specs.power = '';
        specs.color = '';
        break;
      case 'boats':
        specs.brand = '';
        specs.model = '';
        specs.year = '';
        specs.length = '';
        specs.beam = '';
        specs.draft = '';
        specs.engine = '';
        specs.fuel = '';
        specs.berths = '';
        break;
    }
    
    return specs;
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setValue('category', categoryId);
    setValue('subcategory', '');
    setSpecifications(getCategorySpecifications(categoryId));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImages = Array.from(files).map(file => URL.createObjectURL(file));
      setImages(prev => [...prev, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = (data: ListingForm) => {
    // Here you would typically save the listing to your backend
    console.log('Listing data:', { ...data, images, specifications });
    
    // Mock success - redirect to the new listing
    const newListingId = Date.now().toString();
    router.push(`/${data.category}/${newListingId}`);
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Create New Listing - Kerko</title>
        <meta name="description" content="Create a new listing on Kerko marketplace." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="md">
            <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 4 }}>
              Create New Listing
            </Typography>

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
                            onChange={(e) => handleCategoryChange(e.target.value)}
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
                            disabled={!selectedCategory}
                          >
                            {getSubcategories(selectedCategory).map((sub) => (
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

                  {/* Images */}
                  <Grid size={{ xs: 12 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                      Images
                    </Typography>
                    
                    <Box sx={{ mb: 2 }}>
                      <input
                        accept="image/*"
                        style={{ display: 'none' }}
                        id="image-upload"
                        multiple
                        type="file"
                        onChange={handleImageUpload}
                      />
                      <label htmlFor="image-upload">
                        <Button
                          variant="outlined"
                          component="span"
                          startIcon={<UploadIcon />}
                          sx={{ mb: 2 }}
                        >
                          Upload Images
                        </Button>
                      </label>
                    </Box>

                    {images.length > 0 && (
                      <Grid container spacing={2}>
                        {images.map((image, index) => (
                          <Grid size={{ xs: 6, sm: 4, md: 3 }} key={index}>
                            <Box sx={{ position: 'relative' }}>
                              <Box
                                component="img"
                                src={image}
                                alt={`Upload ${index + 1}`}
                                sx={{
                                  width: '100%',
                                  height: 120,
                                  objectFit: 'cover',
                                  borderRadius: 1,
                                }}
                              />
                              <IconButton
                                onClick={() => removeImage(index)}
                                sx={{
                                  position: 'absolute',
                                  top: 4,
                                  right: 4,
                                  bgcolor: 'rgba(0, 0, 0, 0.5)',
                                  color: 'white',
                                  '&:hover': {
                                    bgcolor: 'rgba(0, 0, 0, 0.7)',
                                  },
                                }}
                                size="small"
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    )}
                  </Grid>

                  {/* Submit Button */}
                  <Grid size={{ xs: 12 }}>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                      <Button
                        variant="outlined"
                        onClick={() => router.back()}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        variant="contained"
                        startIcon={<AddIcon />}
                        size="large"
                      >
                        Create Listing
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

export default CreateListingPage;
