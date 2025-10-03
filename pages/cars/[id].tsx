import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Chip,
  Avatar,
  Rating,
  Divider,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Share as ShareIcon,
  Report as ReportIcon,
  LocationOn as LocationIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Verified as VerifiedIcon,
  Visibility as VisibilityIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useUser } from '../../contexts/UserContext';
import SocialFeatures from '../../components/SocialFeatures';

// Import mock data
import listingsData from '../../mock-data/listings.json';

const CarDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated, favorites, addToFavorites, removeFromFavorites } = useUser();
  
  const [listing, setListing] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  useEffect(() => {
    if (id) {
      const foundListing = listingsData.listings.find(l => l.id === id.toString());
      if (foundListing) {
        setListing(foundListing);
      } else {
        // Redirect to 404 or cars page
        router.push('/cars');
      }
    }
  }, [id, router]);

  if (!listing) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography variant="h6">Loading...</Typography>
        </Box>
        <Footer />
      </Box>
    );
  }

  const isFavorite = favorites.includes(listing.id);
  const isOwner = user?.id === listing.seller.id;

  const handleFavoriteClick = () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    if (isFavorite) {
      removeFromFavorites(listing.id);
    } else {
      addToFavorites(listing.id);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: listing.title,
          text: listing.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the message to the seller
    console.log('Contact form submitted:', contactForm);
    setContactDialogOpen(false);
    setContactForm({ name: '', email: '', phone: '', message: '' });
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the report
    console.log('Report submitted');
    setReportDialogOpen(false);
  };

  const formatPrice = (price: number | null, currency: string | null) => {
    if (!price) return 'Contact for price';
    
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
    
    return formatter.format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const specifications = [
    { label: 'Brand', value: listing.specifications.brand },
    { label: 'Model', value: listing.specifications.model },
    { label: 'Year', value: listing.specifications.year },
    { label: 'Mileage', value: `${listing.specifications.mileage?.toLocaleString()} km` },
    { label: 'Fuel Type', value: listing.specifications.fuel },
    { label: 'Transmission', value: listing.specifications.transmission },
    { label: 'Engine', value: listing.specifications.engine },
    { label: 'Color', value: listing.specifications.color },
    { label: 'Previous Owners', value: listing.specifications.owners },
    { label: 'Condition', value: listing.specifications.condition },
  ];

  return (
    <>
      <Head>
        <title>{listing.title} - Kerko</title>
        <meta name="description" content={listing.description} />
        <meta property="og:title" content={listing.title} />
        <meta property="og:description" content={listing.description} />
        <meta property="og:image" content={listing.images[0]} />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              {/* Images */}
              <Grid size={{ xs: 12, md: 8 }}>
                <Paper sx={{ p: 2, mb: 3 }}>
                  <Box sx={{ position: 'relative' }}>
                    <Box
                      component="img"
                      src={listing.images[currentImageIndex] || 'https://via.placeholder.com/800x600?text=No+Image'}
                      alt={listing.title}
                      sx={{
                        width: '100%',
                        height: isMobile ? 300 : 500,
                        objectFit: 'cover',
                        borderRadius: 1,
                      }}
                    />
                    
                    {/* Image navigation */}
                    {listing.images.length > 1 && (
                      <>
                        <IconButton
                          onClick={() => setCurrentImageIndex(Math.max(0, currentImageIndex - 1))}
                          disabled={currentImageIndex === 0}
                          sx={{
                            position: 'absolute',
                            left: 16,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            bgcolor: 'rgba(255, 255, 255, 0.8)',
                            '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.9)' },
                          }}
                        >
                          ←
                        </IconButton>
                        <IconButton
                          onClick={() => setCurrentImageIndex(Math.min(listing.images.length - 1, currentImageIndex + 1))}
                          disabled={currentImageIndex === listing.images.length - 1}
                          sx={{
                            position: 'absolute',
                            right: 16,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            bgcolor: 'rgba(255, 255, 255, 0.8)',
                            '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.9)' },
                          }}
                        >
                          →
                        </IconButton>
                      </>
                    )}
                  </Box>

                  {/* Thumbnail images */}
                  {listing.images.length > 1 && (
                    <Box sx={{ display: 'flex', gap: 1, mt: 2, overflowX: 'auto' }}>
                      {listing.images.map((image: string, index: number) => (
                        <Box
                          key={index}
                          component="img"
                          src={image}
                          alt={`${listing.title} ${index + 1}`}
                          onClick={() => setCurrentImageIndex(index)}
                          sx={{
                            width: 80,
                            height: 60,
                            objectFit: 'cover',
                            borderRadius: 1,
                            cursor: 'pointer',
                            border: currentImageIndex === index ? 2 : 1,
                            borderColor: currentImageIndex === index ? 'primary.main' : 'grey.300',
                          }}
                        />
                      ))}
                    </Box>
                  )}
                </Paper>

                {/* Description */}
                <Paper sx={{ p: 3, mb: 3 }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Description
                  </Typography>
                  <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                    {listing.description}
                  </Typography>
                </Paper>

                {/* Specifications */}
                <Paper sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Specifications
                  </Typography>
                  <Grid container spacing={2}>
                    {specifications.map((spec) => (
                      <Grid size={{ xs: 6, sm: 4 }} key={spec.label}>
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {spec.label}
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>
                            {spec.value}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Paper>
              </Grid>

              {/* Sidebar */}
              <Grid size={{ xs: 12, md: 4 }}>
                {/* Price and Actions */}
                <Paper sx={{ p: 3, mb: 3, position: 'sticky', top: 100 }}>
                  <Typography
                    variant="h4"
                    color="primary"
                    sx={{ fontWeight: 'bold', mb: 2 }}
                  >
                    {formatPrice(listing.price, listing.currency)}
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={() => setContactDialogOpen(true)}
                      disabled={isOwner}
                    >
                      Contact Seller
                    </Button>
                    <IconButton onClick={handleFavoriteClick}>
                      {isFavorite ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
                    </IconButton>
                    <IconButton onClick={handleShare}>
                      <ShareIcon />
                    </IconButton>
                    <IconButton onClick={() => setReportDialogOpen(true)}>
                      <ReportIcon />
                    </IconButton>
                  </Box>

                  {/* Listing Info */}
                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <VisibilityIcon sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        {listing.views} views
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <CalendarIcon sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        Listed on {formatDate(listing.createdAt)}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocationIcon sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        {listing.location}
                      </Typography>
                    </Box>
                  </Box>

                  {listing.featured && (
                    <Chip
                      label="Featured Listing"
                      color="primary"
                      sx={{ mb: 2 }}
                    />
                  )}
                </Paper>

                {/* Seller Info */}
                <Paper sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Seller Information
                  </Typography>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        mr: 2,
                        bgcolor: theme.palette.primary.main,
                      }}
                    >
                      {listing.seller.name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                          {listing.seller.name}
                        </Typography>
                        {listing.seller.verified && (
                          <VerifiedIcon sx={{ fontSize: 20, color: 'primary.main', ml: 1 }} />
                        )}
                      </Box>
                      {listing.seller.rating && (
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Rating
                            value={listing.seller.rating}
                            readOnly
                            size="small"
                            precision={0.1}
                          />
                          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                            ({listing.seller.rating})
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="outlined"
                      startIcon={<PhoneIcon />}
                      fullWidth
                      onClick={() => window.open(`tel:${listing.seller.phone}`)}
                    >
                      Call
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<EmailIcon />}
                      fullWidth
                      onClick={() => window.open(`mailto:${listing.seller.email}`)}
                    >
                      Email
                    </Button>
                  </Box>
                </Paper>
              </Grid>
            </Grid>

            {/* Social Features */}
            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid size={{ xs: 12 }}>
                <SocialFeatures listing={listing} />
              </Grid>
            </Grid>
          </Container>
        </Box>
        
        <Footer />

        {/* Contact Dialog */}
        <Dialog open={contactDialogOpen} onClose={() => setContactDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Contact Seller</DialogTitle>
          <form onSubmit={handleContactSubmit}>
            <DialogContent>
              <TextField
                fullWidth
                label="Your Name"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                required
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Your Email"
                type="email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                required
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Your Phone"
                value={contactForm.phone}
                onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Message"
                multiline
                rows={4}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                placeholder="Hi, I'm interested in this car. Could you tell me more about it?"
                required
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setContactDialogOpen(false)}>Cancel</Button>
              <Button type="submit" variant="contained">Send Message</Button>
            </DialogActions>
          </form>
        </Dialog>

        {/* Report Dialog */}
        <Dialog open={reportDialogOpen} onClose={() => setReportDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Report This Listing</DialogTitle>
          <form onSubmit={handleReportSubmit}>
            <DialogContent>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Please let us know why you're reporting this listing:
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={4}
                placeholder="Describe the issue..."
                required
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setReportDialogOpen(false)}>Cancel</Button>
              <Button type="submit" variant="contained" color="error">Report</Button>
            </DialogActions>
          </form>
        </Dialog>
      </Box>
    </>
  );
};

export default CarDetailPage;
