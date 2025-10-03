import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Star as StarIcon,
  Visibility as VisibilityIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useUser } from '../contexts/UserContext';
import { useRouter } from 'next/router';

interface Promotion {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  features: string[];
  popular?: boolean;
  icon: string;
  color: string;
}

const PromotionsPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const router = useRouter();
  
  const [selectedPromotion, setSelectedPromotion] = useState<string | null>(null);

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  const promotions: Promotion[] = [
    {
      id: 'featured',
      name: 'Featured Listing',
      description: 'Make your listing stand out with a featured badge and priority placement',
      price: 9.99,
      duration: '7 days',
      features: [
        'Featured badge on listing',
        'Priority placement in search results',
        'Highlighted in category pages',
        'Increased visibility',
        'Professional appearance'
      ],
      popular: true,
      icon: '⭐',
      color: 'primary',
    },
    {
      id: 'boost',
      name: 'Boost Listing',
      description: 'Increase your listing visibility with our boost promotion',
      price: 4.99,
      duration: '3 days',
      features: [
        'Higher position in search results',
        'More views and clicks',
        'Increased engagement',
        'Better conversion rates'
      ],
      icon: '🚀',
      color: 'success',
    },
    {
      id: 'premium',
      name: 'Premium Package',
      description: 'Complete promotion package with all features included',
      price: 19.99,
      duration: '14 days',
      features: [
        'Featured listing badge',
        'Priority placement',
        'Highlighted in all pages',
        'Maximum visibility',
        'Professional appearance',
        'Analytics dashboard',
        'Customer support priority'
      ],
      icon: '👑',
      color: 'warning',
    },
    {
      id: 'urgent',
      name: 'Urgent Sale',
      description: 'Mark your listing as urgent to attract quick buyers',
      price: 2.99,
      duration: '5 days',
      features: [
        'Urgent sale badge',
        'Special highlighting',
        'Increased urgency perception',
        'Faster sales potential'
      ],
      icon: '⚡',
      color: 'error',
    },
  ];

  const handleSelectPromotion = (promotionId: string) => {
    setSelectedPromotion(promotionId);
    // Here you would typically redirect to payment or apply the promotion
    console.log('Selected promotion:', promotionId);
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Promotions - Kerko</title>
        <meta name="description" content="Boost your listings with Kerko promotions." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 6, textAlign: 'center' }}>
              <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
                Boost Your Listings
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
                Make your listings stand out and reach more potential buyers with our promotion packages
              </Typography>
            </Box>

            {/* Benefits */}
            <Paper sx={{ p: 4, mb: 6, bgcolor: 'primary.main', color: 'white' }}>
              <Grid container spacing={3} alignItems="center">
                <Grid size={{ xs: 12, md: 8 }}>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
                    Why promote your listings?
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <VisibilityIcon sx={{ mr: 1 }} />
                        <Typography variant="body1">
                          <strong>3x more views</strong> on average
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <TrendingUpIcon sx={{ mr: 1 }} />
                        <Typography variant="body1">
                          <strong>50% faster</strong> sales
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <StarIcon sx={{ mr: 1 }} />
                        <Typography variant="body1">
                          <strong>Professional</strong> appearance
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <CheckIcon sx={{ mr: 1 }} />
                        <Typography variant="body1">
                          <strong>Guaranteed</strong> visibility
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 1 }}>
                      89%
                    </Typography>
                    <Typography variant="body1">
                      of promoted listings sell within 7 days
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>

            {/* Promotion Packages */}
            <Grid container spacing={3}>
              {promotions.map((promotion) => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={promotion.id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative',
                      border: promotion.popular ? 2 : 1,
                      borderColor: promotion.popular ? 'primary.main' : 'divider',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: theme.shadows[8],
                      },
                      transition: 'all 0.3s ease-in-out',
                    }}
                  >
                    {promotion.popular && (
                      <Chip
                        label="Most Popular"
                        color="primary"
                        sx={{
                          position: 'absolute',
                          top: -12,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          zIndex: 1,
                        }}
                      />
                    )}
                    
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Box sx={{ textAlign: 'center', mb: 3 }}>
                        <Typography variant="h2" sx={{ mb: 1 }}>
                          {promotion.icon}
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
                          {promotion.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {promotion.description}
                        </Typography>
                      </Box>

                      <Box sx={{ textAlign: 'center', mb: 3 }}>
                        <Typography variant="h3" sx={{ fontWeight: 'bold', color: `${promotion.color}.main` }}>
                          €{promotion.price}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          for {promotion.duration}
                        </Typography>
                      </Box>

                      <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 2 }}>
                          What's included:
                        </Typography>
                        {promotion.features.map((feature, index) => (
                          <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <CheckIcon sx={{ fontSize: 16, color: 'success.main', mr: 1 }} />
                            <Typography variant="body2">
                              {feature}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </CardContent>

                    <CardActions sx={{ p: 3, pt: 0 }}>
                      <Button
                        variant={promotion.popular ? 'contained' : 'outlined'}
                        color={promotion.color as any}
                        fullWidth
                        onClick={() => handleSelectPromotion(promotion.id)}
                        size="large"
                      >
                        Select Package
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* FAQ Section */}
            <Box sx={{ mt: 8 }}>
              <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}>
                Frequently Asked Questions
              </Typography>
              
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Paper sx={{ p: 3, height: '100%' }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                      How do promotions work?
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      When you purchase a promotion, your listing gets special treatment in our search results and category pages. This means more people will see your listing, leading to more views and faster sales.
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid size={{ xs: 12, md: 6 }}>
                  <Paper sx={{ p: 3, height: '100%' }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                      Can I change my promotion?
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Yes! You can upgrade or change your promotion at any time. Any remaining time from your current promotion will be credited towards the new one.
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid size={{ xs: 12, md: 6 }}>
                  <Paper sx={{ p: 3, height: '100%' }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                      What payment methods do you accept?
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely and your information is protected.
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid size={{ xs: 12, md: 6 }}>
                  <Paper sx={{ p: 3, height: '100%' }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                      Is there a money-back guarantee?
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Yes! If you're not satisfied with your promotion results, we offer a full refund within 48 hours of purchase.
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default PromotionsPage;

