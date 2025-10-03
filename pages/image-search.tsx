import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  CameraAlt as CameraIcon,
  Search as SearchIcon,
  Image as ImageIcon,
  AutoAwesome as AIIcon,
  TrendingUp as TrendingUpIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ImageSearch from '../components/ImageSearch';

const ImageSearchPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [imageSearchOpen, setImageSearchOpen] = useState(false);

  return (
    <>
      <Head>
        <title>Image Search - Kerko</title>
        <meta name="description" content="Search for items using images with AI-powered image recognition on Kerko" />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            <Typography
              variant={isMobile ? 'h4' : 'h3'}
              component="h1"
              gutterBottom
              sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}
            >
              AI Image Search
            </Typography>
            
            <Typography
              variant="h6"
              component="p"
              sx={{ mb: 4, textAlign: 'center', color: 'text.secondary', maxWidth: 800, mx: 'auto' }}
            >
              Upload an image to find similar items using our advanced AI image recognition technology. 
              Perfect for when you see something you like but don't know how to describe it.
            </Typography>

            {/* Main Search Button */}
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => setImageSearchOpen(true)}
                startIcon={<CameraIcon />}
                sx={{
                  py: 2,
                  px: 4,
                  fontSize: '1.2rem',
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                  boxShadow: theme.shadows[8],
                  '&:hover': {
                    boxShadow: theme.shadows[12],
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease-in-out',
                }}
              >
                Start Image Search
              </Button>
            </Box>

            {/* Features Grid */}
            <Grid container spacing={4} sx={{ mb: 6 }}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
                  <CardContent>
                    <AIIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                      AI-Powered Recognition
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Our advanced AI analyzes your image to identify objects, brands, and features with high accuracy.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid size={{ xs: 12, md: 4 }}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
                  <CardContent>
                    <SearchIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                      Smart Matching
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Find similar items based on visual similarity, not just text descriptions.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid size={{ xs: 12, md: 4 }}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
                  <CardContent>
                    <TrendingUpIcon sx={{ fontSize: 48, color: 'success.main', mb: 2 }} />
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                      Instant Results
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Get results in seconds with confidence scores and similarity ratings.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* How It Works */}
            <Card sx={{ mb: 6 }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: 4 }}>
                  How Image Search Works
                </Typography>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          bgcolor: 'primary.main',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.5rem',
                          fontWeight: 'bold',
                          mx: 'auto',
                          mb: 2,
                        }}
                      >
                        1
                      </Box>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Upload Image
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Take a photo or upload an image of the item you're looking for
                      </Typography>
                    </Box>
                  </Grid>
                  
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          bgcolor: 'secondary.main',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.5rem',
                          fontWeight: 'bold',
                          mx: 'auto',
                          mb: 2,
                        }}
                      >
                        2
                      </Box>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        AI Analysis
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Our AI analyzes the image to identify objects, features, and characteristics
                      </Typography>
                    </Box>
                  </Grid>
                  
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          bgcolor: 'success.main',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.5rem',
                          fontWeight: 'bold',
                          mx: 'auto',
                          mb: 2,
                        }}
                      >
                        3
                      </Box>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Smart Matching
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Compare against our database to find visually similar items
                      </Typography>
                    </Box>
                  </Grid>
                  
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          bgcolor: 'warning.main',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.5rem',
                          fontWeight: 'bold',
                          mx: 'auto',
                          mb: 2,
                        }}
                      >
                        4
                      </Box>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Get Results
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        View similar items with confidence scores and similarity ratings
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Use Cases */}
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: 4 }}>
                  Perfect For
                </Typography>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <ImageIcon sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        Cars & Vehicles
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Find similar cars by uploading photos of vehicles you see on the street or in ads.
                    </Typography>
                  </Grid>
                  
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <StarIcon sx={{ fontSize: 32, color: 'secondary.main', mr: 2 }} />
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        Electronics
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Identify smartphones, laptops, and other electronics from photos.
                    </Typography>
                  </Grid>
                  
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <CameraIcon sx={{ fontSize: 32, color: 'success.main', mr: 2 }} />
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        Fashion & Accessories
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Find similar clothing, shoes, and accessories from fashion photos.
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Container>
        </Box>
        
        <Footer />
        
        {/* Image Search Dialog */}
        <ImageSearch
          open={imageSearchOpen}
          onClose={() => setImageSearchOpen(false)}
          onResults={(results) => {
            console.log('Image search results:', results);
            // Handle results
          }}
        />
      </Box>
    </>
  );
};

export default ImageSearchPage;


