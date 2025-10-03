import React, { useState } from 'react';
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
  Button,
  Tooltip,
  Badge,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Share as ShareIcon,
  Visibility as VisibilityIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
  Star as StarIcon,
  Verified as VerifiedIcon,
  TrendingUp as TrendingUpIcon,
  AttachMoney as MoneyIcon,
  Comment as CommentIcon,
  People as PeopleIcon,
} from '@mui/icons-material';
import { useUser } from '../contexts/UserContext';
import { useGamification } from '../contexts/GamificationContext';
import ARPreview from './ARPreview';
import PriceIntelligence from './PriceIntelligence';
import SocialFeatures from './SocialFeatures';

interface EnhancedListingCardProps {
  listing: any;
  showActions?: boolean;
  showSocialFeatures?: boolean;
  onFavorite?: (listingId: string) => void;
  onShare?: (listingId: string) => void;
  onView?: (listingId: string) => void;
  onSocialAction?: (action: string, data: any) => void;
}

const EnhancedListingCard: React.FC<EnhancedListingCardProps> = ({
  listing,
  showActions = true,
  showSocialFeatures = false,
  onFavorite,
  onShare,
  onView,
  onSocialAction,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const { addPoints, updateStats } = useGamification();
  const [isFavorited, setIsFavorited] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const [showPriceIntelligence, setShowPriceIntelligence] = useState(false);

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    if (onFavorite) {
      onFavorite(listing.id);
    }
    
    // Gamification: Add points for favoriting
    if (!isFavorited) {
      addPoints(5, 'Added item to favorites');
      updateStats({ itemsFavorited: 1 });
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: listing.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
    if (onShare) {
      onShare(listing.id);
    }
  };

  const handleView = () => {
    if (onView) {
      onView(listing.id);
    } else {
      window.location.href = `/${listing.category}/${listing.id}`;
    }
    
    // Gamification: Add points for viewing
    addPoints(2, 'Viewed listing');
  };

  const formatPrice = (price: number, currency: string) => {
    // Handle null or undefined currency
    const safeCurrency = currency || 'EUR';
    
    // Handle null or undefined price
    if (!price || price === 0) {
      return 'Price on request';
    }
    
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: safeCurrency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price);
    } catch (error) {
      // Fallback if currency is still invalid
      return `${price.toLocaleString()} ${safeCurrency}`;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getConditionColor = (condition: string) => {
    switch (condition?.toLowerCase()) {
      case 'new':
        return 'success';
      case 'like new':
      case 'excellent':
        return 'primary';
      case 'good':
        return 'info';
      case 'fair':
        return 'warning';
      case 'poor':
        return 'error';
      default:
        return 'default';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'cars':
        return '🚗';
      case 'motorcycles':
        return '🏍️';
      case 'boats':
        return '⛵';
      case 'real-estate':
        return '🏠';
      case 'jobs':
        return '💼';
      case 'marketplace':
        return '🏪';
      default:
        return '📦';
    }
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease-in-out',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: theme.shadows[8],
          '& .listing-image': {
            transform: 'scale(1.05)',
          },
        },
      }}
      onClick={handleView}
    >
      {/* Image Section */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height={isMobile ? 200 : 240}
          image={listing.images?.[imageIndex] || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={listing.title}
          className="listing-image"
          sx={{
            transition: 'transform 0.3s ease-in-out',
            objectFit: 'cover',
          }}
        />
        
        {/* Overlay Badges */}
        <Box
          sx={{
            position: 'absolute',
            top: 8,
            left: 8,
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
          }}
        >
          {listing.featured && (
            <Chip
              icon={<StarIcon />}
              label="Featured"
              size="small"
              color="warning"
              sx={{ 
                bgcolor: 'rgba(255, 255, 255, 0.9)',
                color: 'warning.dark',
                fontWeight: 'bold',
              }}
            />
          )}
          {listing.specifications?.condition && (
            <Chip
              label={listing.specifications.condition}
              size="small"
              color={getConditionColor(listing.specifications.condition) as any}
              sx={{ 
                bgcolor: 'rgba(255, 255, 255, 0.9)',
                fontWeight: 'bold',
              }}
            />
          )}
        </Box>

        {/* Image Navigation */}
        {listing.images && listing.images.length > 1 && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 8,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 0.5,
            }}
          >
            {listing.images.map((_: any, index: number) => (
              <Box
                key={index}
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  bgcolor: index === imageIndex ? 'white' : 'rgba(255, 255, 255, 0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setImageIndex(index);
                }}
              />
            ))}
          </Box>
        )}

        {/* Action Buttons */}
        {showActions && (
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
            }}
          >
            <Tooltip title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}>
              <IconButton
                onClick={(e) => {
                  e.stopPropagation();
                  handleFavorite();
                }}
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.9)',
                  '&:hover': { bgcolor: 'white' },
                }}
              >
                {isFavorited ? (
                  <FavoriteIcon color="error" />
                ) : (
                  <FavoriteBorderIcon />
                )}
              </IconButton>
            </Tooltip>
            
            <Tooltip title="Share">
              <IconButton
                onClick={(e) => {
                  e.stopPropagation();
                  handleShare();
                }}
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.9)',
                  '&:hover': { bgcolor: 'white' },
                }}
              >
                <ShareIcon />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Box>

      {/* Content Section */}
      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        {/* Title and Category */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
          <Typography variant="h6" component="h3" sx={{ 
            fontWeight: 'bold',
            flexGrow: 1,
            lineHeight: 1.2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {listing.title}
          </Typography>
          <Chip
            icon={<span>{getCategoryIcon(listing.category)}</span>}
            label={listing.category}
            size="small"
            variant="outlined"
            sx={{ textTransform: 'capitalize', flexShrink: 0 }}
          />
        </Box>

        {/* Price */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 'bold',
              color: 'primary.main',
            }}
          >
            {formatPrice(listing.price, listing.currency)}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setShowPriceIntelligence(!showPriceIntelligence);
              }}
              sx={{ color: 'primary.main' }}
              title="Price Intelligence"
            >
              <MoneyIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.4,
          }}
        >
          {listing.description}
        </Typography>

        {/* Specifications */}
        {listing.specifications && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
            {listing.specifications.year && (
              <Chip label={listing.specifications.year} size="small" variant="outlined" />
            )}
            {listing.specifications.brand && (
              <Chip label={listing.specifications.brand} size="small" variant="outlined" />
            )}
            {listing.specifications.mileage && (
              <Chip 
                label={`${listing.specifications.mileage.toLocaleString()} km`} 
                size="small" 
                variant="outlined" 
              />
            )}
            {listing.specifications.area && (
              <Chip 
                label={`${listing.specifications.area} m²`} 
                size="small" 
                variant="outlined" 
              />
            )}
          </Box>
        )}

        {/* Location and Date */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <LocationIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            {listing.location}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ScheduleIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            {formatDate(listing.createdAt)}
          </Typography>
        </Box>
      </CardContent>

      {/* Seller Section */}
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1 }}>
          <Avatar
            src={listing.seller?.avatar}
            sx={{ width: 32, height: 32 }}
          >
            {listing.seller?.name?.charAt(0)}
          </Avatar>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {listing.seller?.name}
              </Typography>
              {listing.seller?.verified && (
                <VerifiedIcon fontSize="small" color="primary" />
              )}
            </Box>
            {listing.seller?.rating && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Rating
                  value={listing.seller.rating}
                  readOnly
                  size="small"
                  precision={0.1}
                />
                <Typography variant="caption" color="text.secondary">
                  ({listing.seller.rating})
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title={`${listing.views} views`}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <VisibilityIcon fontSize="small" color="action" />
              <Typography variant="caption" color="text.secondary">
                {listing.views}
              </Typography>
            </Box>
          </Tooltip>
        </Box>
      </CardActions>

      {/* Price Intelligence */}
      {showPriceIntelligence && (
        <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
          <PriceIntelligence item={listing} />
        </Box>
      )}

      {/* Social Features */}
      {showSocialFeatures && (
        <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
          <SocialFeatures listing={listing} onSocialAction={onSocialAction} />
        </Box>
      )}

      {/* AR Preview */}
      <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
        <ARPreview item={listing} />
      </Box>
    </Card>
  );
};

export default EnhancedListingCard;
