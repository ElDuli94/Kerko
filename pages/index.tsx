import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  Star as StarIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ListingCard from '../components/ListingCard';
import FeaturedSection from '../components/FeaturedSection';
import StatsSection from '../components/StatsSection';
import MarketHeatMap from '../components/MarketHeatMap';
import ChatbotTrigger from '../components/ChatbotTrigger';
import SocialFeed from '../components/SocialFeed';
import PersonalizationEngine from '../components/PersonalizationEngine';
import { useSearch } from '../contexts/SearchContext';
import { usePersonalization } from '../contexts/PersonalizationContext';
import { useUser } from '../contexts/UserContext';
import { useTranslation } from '../contexts/TranslationContext';

// Import mock data
import listingsData from '../mock-data/listings.json';
import categoriesData from '../mock-data/categories.json';

const HomePage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { updateFilters } = useSearch();
  const { user, isAuthenticated } = useUser();
  const { translate } = useTranslation();
  
  const [featuredListings, setFeaturedListings] = useState<any[]>([]);
  const [recentListings, setRecentListings] = useState<any[]>([]);
  const [carListings, setCarListings] = useState<any[]>([]);
  const [realEstateListings, setRealEstateListings] = useState<any[]>([]);
  const [jobListings, setJobListings] = useState<any[]>([]);

  useEffect(() => {
    // Filter listings by category and featured status
    const featured = listingsData.listings.filter(listing => listing.featured);
    const recent = listingsData.listings
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 8);
    const cars = listingsData.listings.filter(listing => listing.category === 'cars');
    const realEstate = listingsData.listings.filter(listing => listing.category === 'real-estate');
    const jobs = listingsData.listings.filter(listing => listing.category === 'jobs');
    
    setFeaturedListings(featured);
    setRecentListings(recent);
    setCarListings(cars);
    setRealEstateListings(realEstate);
    setJobListings(jobs);
  }, []);

  const handleCategoryClick = (categoryId: string) => {
    updateFilters({ category: categoryId });
    window.location.href = `/${categoryId}`;
  };


  return (
    <>
      <Head>
        <title>Kerko - The Balkans' Leading Marketplace</title>
        <meta name="description" content="Buy, sell, and find everything you need in the Balkans. Cars, real estate, jobs, and more on Kerko." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1 }}>
          {/* Hero Section */}
          <Box
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              color: 'white',
              py: 8,
              textAlign: 'center',
            }}
          >
            <Container maxWidth="lg">
              <Typography
                variant={isMobile ? 'h3' : 'h2'}
                component="h1"
                gutterBottom
                sx={{ fontWeight: 'bold', mb: 3 }}
                data-translate="Welcome to Kerko"
              >
                {translate('Welcome to Kerko', 'Welcome to Kerko')}
              </Typography>
              <Typography
                variant={isMobile ? 'h6' : 'h5'}
                component="p"
                sx={{ mb: 4, opacity: 0.9, maxWidth: 600, mx: 'auto' }}
                data-translate="The Balkans' leading marketplace. Buy, sell, and find everything you need - from cars and real estate to jobs and services."
              >
                {translate('The Balkans\' leading marketplace. Buy, sell, and find everything you need - from cars and real estate to jobs and services.', 'The Balkans\' leading marketplace. Buy, sell, and find everything you need - from cars and real estate to jobs and services.')}
              </Typography>
              
              {/* Browse Categories */}
              <Typography
                variant="h4"
                component="h2"
                gutterBottom
                sx={{ textAlign: 'center', fontWeight: 'bold', mb: 4, color: 'white' }}
                data-translate="Browse Categories"
              >
                {translate('Browse Categories', 'Browse Categories')}
              </Typography>
            
              <Grid container spacing={3}>
                {categoriesData.categories.map((category) => (
                  <Grid size={{ xs: 6, sm: 4, md: 2 }} key={category.id}>
                    <Card
                      sx={{
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease-in-out',
                        border: '2px solid transparent',
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        '&:hover': {
                          transform: 'translateY(-8px)',
                          boxShadow: theme.shadows[12],
                          border: '2px solid rgba(255, 255, 255, 0.5)',
                          bgcolor: 'rgba(255, 255, 255, 0.2)',
                          '& .category-icon': {
                            transform: 'scale(1.2)',
                          }
                        },
                      }}
                      onClick={() => handleCategoryClick(category.id)}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Typography 
                          variant="h3" 
                          className="category-icon"
                          sx={{ 
                            mb: 2,
                            transition: 'transform 0.3s ease-in-out',
                            display: 'block',
                            fontSize: '3rem'
                          }}
                        >
                          {category.icon}
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, color: 'white' }}>
                          {category.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                          {category.nameLocal}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Container>
          </Box>

                  {/* Statistics Section */}
                  <StatsSection />

                  {/* Market Heat Map Section */}
                  <Box sx={{ bgcolor: 'background.paper', py: 6 }}>
                    <Container maxWidth="lg">
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                        <Box>
                          <Typography 
                            variant="h4" 
                            component="h2" 
                            sx={{ fontWeight: 'bold', color: 'text.primary' }}
                            data-translate="Market Heat Map"
                          >
                            {translate('Market Heat Map', 'Market Heat Map')}
                          </Typography>
                          <Typography 
                            variant="body1" 
                            color="text.secondary"
                            data-translate="Discover market trends and activity hotspots across the Balkans"
                          >
                            {translate('Discover market trends and activity hotspots across the Balkans', 'Discover market trends and activity hotspots across the Balkans')}
                          </Typography>
                        </Box>
                        <Button
                          variant="outlined"
                          onClick={() => window.location.href = '/market-heatmap'}
                          sx={{ textTransform: 'none' }}
                          data-translate="View Full Map"
                        >
                          {translate('View Full Map', 'View Full Map')}
                        </Button>
                      </Box>
                      <MarketHeatMap height={400} showFilters={false} />
                    </Container>
                  </Box>

                  {/* Personalization Section */}
                  {isAuthenticated && (
                    <Box sx={{ bgcolor: 'grey.50', py: 6 }}>
                      <Container maxWidth="lg">
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                          <Box>
                            <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                              AI Personalization
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                              Get personalized recommendations based on your preferences and behavior
                            </Typography>
                          </Box>
                          <Button
                            variant="outlined"
                            onClick={() => window.location.href = '/personalization'}
                            sx={{ textTransform: 'none' }}
                          >
                            View Dashboard
                          </Button>
                        </Box>
                        <Grid container spacing={3}>
                          <Grid size={{ xs: 12, md: 8 }}>
                            <PersonalizationEngine />
                          </Grid>
                          <Grid size={{ xs: 12, md: 4 }}>
                            <Card sx={{ height: '100%' }}>
                              <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                  Why Personalization?
                                </Typography>
                                <List dense>
                                  <ListItem>
                                    <ListItemText
                                      primary="Tailored Recommendations"
                                      secondary="Get suggestions that match your interests"
                                    />
                                  </ListItem>
                                  <ListItem>
                                    <ListItemText
                                      primary="Faster Discovery"
                                      secondary="Find what you're looking for quicker"
                                    />
                                  </ListItem>
                                  <ListItem>
                                    <ListItemText
                                      primary="Better Experience"
                                      secondary="Enjoy a more relevant browsing experience"
                                    />
                                  </ListItem>
                                </List>
                              </CardContent>
                            </Card>
                          </Grid>
                        </Grid>
                      </Container>
                    </Box>
                  )}

                  {/* Featured Listings */}
          {featuredListings.length > 0 && (
            <FeaturedSection
              title="Featured Listings"
              subtitle="Hand-picked premium listings from our community"
              listings={featuredListings}
              maxItems={8}
              refreshable={true}
            />
          )}

          {/* Cars Section */}
          {carListings.length > 0 && (
            <FeaturedSection
              title="Popular Cars"
              subtitle="Find your perfect vehicle from our car collection"
              listings={carListings}
              category="cars"
              maxItems={4}
            />
          )}

          {/* Real Estate Section */}
          {realEstateListings.length > 0 && (
            <FeaturedSection
              title="Premium Properties"
              subtitle="Discover beautiful homes and apartments"
              listings={realEstateListings}
              category="real-estate"
              maxItems={4}
            />
          )}

          {/* Jobs Section */}
          {jobListings.length > 0 && (
            <FeaturedSection
              title="Latest Jobs"
              subtitle="Find your next career opportunity"
              listings={jobListings}
              category="jobs"
              maxItems={4}
            />
          )}

          {/* Recent Listings */}
          <FeaturedSection
            title="Latest Listings"
            subtitle="Fresh listings added today"
            listings={recentListings}
            maxItems={8}
            refreshable={true}
          />

          {/* Social Feed Section */}
          <Box sx={{ bgcolor: 'grey.100', py: 6 }}>
            <Container maxWidth="lg">
              <Typography
                variant="h4"
                component="h2"
                gutterBottom
                sx={{ textAlign: 'center', fontWeight: 'bold', mb: 6, color: 'text.primary' }}
              >
                Community Activity
              </Typography>
              <SocialFeed height={600} />
            </Container>
          </Box>

          {/* Why Choose Kerko */}
          <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 6 }}>
            <Container maxWidth="lg">
              <Typography
                variant="h4"
                component="h2"
                gutterBottom
                sx={{ textAlign: 'center', fontWeight: 'bold', mb: 4 }}
              >
                Why Choose Kerko?
              </Typography>
              
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ 
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 2,
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    transition: 'transform 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    }
                  }}>
                    <Typography variant="h2" sx={{ mb: 2, fontSize: '3rem' }}>
                      🛡️
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                      Safe & Secure
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      Verified sellers and secure payment options ensure your transactions are safe.
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ 
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 2,
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    transition: 'transform 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    }
                  }}>
                    <Typography variant="h2" sx={{ mb: 2, fontSize: '3rem' }}>
                      🌍
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                      Local & Regional
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      Serving all Balkan countries with local language support and regional expertise.
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ 
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 2,
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    transition: 'transform 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    }
                  }}>
                    <Typography variant="h2" sx={{ mb: 2, fontSize: '3rem' }}>
                      ⚡
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                      Fast & Easy
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      List items in minutes and find what you're looking for with our powerful search.
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Container>
          </Box>
        </Box>
        
        <Footer />
        
        {/* AI Chatbot */}
        <ChatbotTrigger />
      </Box>
    </>
  );
};

export default HomePage;
