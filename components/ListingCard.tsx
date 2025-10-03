import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Box,
  Chip,
  IconButton,
  Avatar,
  Rating,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  LocationOn as LocationIcon,
  Visibility as VisibilityIcon,
  Verified as VerifiedIcon,
} from '@mui/icons-material';
import { useUser } from '../contexts/UserContext';

interface Listing {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  price: number | null;
  currency: string | null;
  location: string;
  description: string;
  images: string[];
  specifications: Record<string, any>;
  seller: {
    id: string;
    name: string;
    phone?: string;
    email?: string;
    rating?: number;
    verified: boolean;
  };
  createdAt: string;
  updatedAt: string;
  featured: boolean;
  views: number;
}

interface ListingCardProps {
  listing: Listing;
  onFavorite?: (listingId: string) => void;
  onView?: (listingId: string) => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, onFavorite, onView }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user, isAuthenticated, favorites, addToFavorites, removeFromFavorites } = useUser();
  
  const isFavorite = favorites.includes(listing.id);
  const isOwner = user?.id === listing.seller.id;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      // Redirect to login
      window.location.href = '/login';
      return;
    }
    
    if (isFavorite) {
      removeFromFavorites(listing.id);
    } else {
      addToFavorites(listing.id);
    }
    
    if (onFavorite) {
      onFavorite(listing.id);
    }
  };

  const handleCardClick = () => {
    if (onView) {
      onView(listing.id);
    } else {
      window.location.href = `/${listing.category}/${listing.id}`;
    }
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
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString();
  };

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      'marketplace': '🏪',
      'cars': '🚗',
      'motorcycles': '🏍️',
      'boats': '⛵',
      'real-estate': '🏠',
      'jobs': '💼',
    };
    return icons[category] || '📦';
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'all 0.3s ease-in-out',
        border: '1px solid rgba(0, 0, 0, 0.1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: theme.shadows[12],
          border: `2px solid ${theme.palette.primary.main}`,
        },
        position: 'relative',
        overflow: 'hidden',
      }}
      onClick={handleCardClick}
    >
      {/* Featured badge */}
      {listing.featured && (
        <Chip
          label="Featured"
          color="primary"
          size="small"
          sx={{
            position: 'absolute',
            top: 8,
            left: 8,
            zIndex: 1,
            fontWeight: 'bold',
          }}
        />
      )}

      {/* Favorite button */}
      <IconButton
        onClick={handleFavoriteClick}
        sx={{
          position: 'absolute',
          top: 8,
          right: 8,
          zIndex: 1,
          bgcolor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(0, 0, 0, 0.1)',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            bgcolor: 'rgba(255, 255, 255, 1)',
            transform: 'scale(1.1)',
            boxShadow: theme.shadows[4],
          },
        }}
      >
        {isFavorite ? (
          <FavoriteIcon color="error" sx={{ fontSize: 20 }} />
        ) : (
          <FavoriteBorderIcon sx={{ fontSize: 20 }} />
        )}
      </IconButton>

      {/* Image */}
      <CardMedia
        component="img"
        height={isMobile ? 200 : 240}
        image={listing.images[0] || 'https://via.placeholder.com/400x240?text=No+Image'}
        alt={listing.title}
        sx={{
          objectFit: 'cover',
        }}
      />

      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        {/* Title and category */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Typography variant="body2" sx={{ mr: 1 }}>
            {getCategoryIcon(listing.category)}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
            {listing.category.replace('-', ' ')}
          </Typography>
        </Box>

        <Typography
          variant="h6"
          component="h3"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '3em',
          }}
        >
          {listing.title}
        </Typography>

        {/* Price */}
        <Typography
          variant="h5"
          color="primary"
          sx={{ fontWeight: 'bold', mb: 1 }}
        >
          {formatPrice(listing.price, listing.currency)}
        </Typography>

        {/* Location */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <LocationIcon sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {listing.location}
          </Typography>
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            mb: 2,
          }}
        >
          {listing.description}
        </Typography>

        {/* Seller info */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Avatar
            sx={{
              width: 24,
              height: 24,
              mr: 1,
              bgcolor: theme.palette.primary.main,
              fontSize: '0.75rem',
            }}
          >
            {listing.seller.name.charAt(0)}
          </Avatar>
          <Typography variant="body2" sx={{ flexGrow: 1 }}>
            {listing.seller.name}
          </Typography>
          {listing.seller.verified && (
            <VerifiedIcon sx={{ fontSize: 16, color: 'primary.main', ml: 0.5 }} />
          )}
        </Box>

        {/* Seller rating */}
        {listing.seller.rating && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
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
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0, justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <VisibilityIcon sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {listing.views} views
          </Typography>
        </Box>
        
        <Typography variant="body2" color="text.secondary">
          {formatDate(listing.createdAt)}
        </Typography>
      </CardActions>
    </Card>
  );
};

export default ListingCard;
