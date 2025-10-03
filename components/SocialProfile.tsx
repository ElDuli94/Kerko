import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Tabs,
  Tab,
  Grid,
  IconButton,
  Tooltip,
  Badge,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Person as PersonIcon,
  Store as StoreIcon,
  Favorite as FavoriteIcon,
  Share as ShareIcon,
  Message as MessageIcon,
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
  Verified as VerifiedIcon,
  MoreVert as MoreIcon,
  Edit as EditIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Security as SecurityIcon,
  Help as HelpIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import { useUser } from '../contexts/UserContext';
import { useGamification } from '../contexts/GamificationContext';
import listingsData from '../mock-data/listings.json';

interface SocialProfileProps {
  userId?: string;
  isOwnProfile?: boolean;
}

interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  coverImage?: string;
  bio: string;
  location: string;
  joinDate: string;
  verified: boolean;
  stats: {
    listings: number;
    followers: number;
    following: number;
    likes: number;
    reviews: number;
    rating: number;
  };
  badges: string[];
  recentActivity: Array<{ type: string; text: string; timestamp: string; }>;
  listings: any[];
}

const SocialProfile: React.FC<SocialProfileProps> = ({ userId, isOwnProfile = false }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const { addPoints, updateStats } = useGamification();
  
  const [activeTab, setActiveTab] = useState(0);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  // Generate mock profile data
  useEffect(() => {
    const generateMockProfile = (): UserProfile => {
      const mockUser = {
        id: userId || 'current-user',
        name: isOwnProfile ? (user?.name || 'Your Name') : 'Ana Kovačević',
        username: isOwnProfile ? (user?.name?.toLowerCase().replace(/\s+/g, '_') || 'yourusername') : 'ana_kovacevic',
        avatar: isOwnProfile ? (user?.avatar || 'https://i.pravatar.cc/150?img=1') : 'https://i.pravatar.cc/150?img=1',
        coverImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=200&fit=crop',
        bio: isOwnProfile 
          ? 'Welcome to my profile! I love buying and selling quality items on Kerko.'
          : 'Passionate about finding great deals and connecting with amazing people. Always looking for unique items!',
        location: 'Belgrade, Serbia',
        joinDate: '2023-01-15',
        verified: true,
        stats: {
          listings: Math.floor(Math.random() * 50) + 10,
          followers: Math.floor(Math.random() * 1000) + 100,
          following: Math.floor(Math.random() * 500) + 50,
          likes: Math.floor(Math.random() * 2000) + 200,
          reviews: Math.floor(Math.random() * 100) + 10,
          rating: 4.5 + Math.random() * 0.5,
        },
        badges: ['Top Seller', 'Verified User', 'Active Member', 'Helpful Reviewer'],
        recentActivity: [] as Array<{ type: string; text: string; timestamp: string; }>,
        listings: [] as any[],
      };

      // Add recent activity
      mockUser.recentActivity = [
        { type: 'listing', text: 'Listed a new item', timestamp: '2 hours ago' },
        { type: 'sale', text: 'Sold an item', timestamp: '1 day ago' },
        { type: 'review', text: 'Left a review', timestamp: '2 days ago' },
        { type: 'follow', text: 'Started following someone', timestamp: '3 days ago' },
      ];

      // Add user's listings
      mockUser.listings = listingsData.listings
        .filter(listing => Math.random() > 0.5)
        .slice(0, 6)
        .map(listing => ({
          ...listing,
          isOwn: true,
        }));

      return mockUser;
    };

    setLoading(true);
    setTimeout(() => {
      setProfile(generateMockProfile());
      setLoading(false);
    }, 1000);
  }, [userId, isOwnProfile, user]);

  const handleFollow = () => {
    if (profile) {
      setIsFollowing(!isFollowing);
      setProfile(prev => prev ? {
        ...prev,
        stats: {
          ...prev.stats,
          followers: isFollowing ? prev.stats.followers - 1 : prev.stats.followers + 1,
        },
      } : null);
      
      addPoints(3, isFollowing ? 'Unfollowed user' : 'Followed user');
    }
  };

  const handleMessage = () => {
    addPoints(2, 'Started conversation');
    // In a real app, this would open a chat
    alert('Message functionality (dummy)');
  };

  const handleShare = () => {
    if (profile) {
      if (navigator.share) {
        navigator.share({
          title: `${profile.name} on Kerko`,
          text: `Check out ${profile.name}'s profile on Kerko!`,
          url: `${window.location.origin}/profile/${profile.id}`,
        });
      } else {
        navigator.clipboard.writeText(`${window.location.origin}/profile/${profile.id}`);
      }
      
      addPoints(5, 'Shared profile');
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
    });
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400, py: 4 }}>
        <Typography variant="h6" color="text.secondary">Loading profile...</Typography>
      </Box>
    );
  }

  if (!profile) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400, py: 4 }}>
        <Typography variant="h6" color="error">Profile not found</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      {/* Cover Image */}
      <Box
        sx={{
          height: 200,
          backgroundImage: `url(${profile.coverImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          borderRadius: 2,
          mb: 2,
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            bottom: -50,
            left: 20,
            display: 'flex',
            alignItems: 'flex-end',
            gap: 2,
          }}
        >
          <Avatar
            src={profile.avatar}
            alt={profile.name}
            sx={{ width: 100, height: 100, border: '4px solid white' }}
          />
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                {profile.name}
              </Typography>
              {profile.verified && (
                <VerifiedIcon color="primary" />
              )}
            </Box>
            <Typography variant="body2" color="text.secondary">
              @{profile.username}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Profile Actions */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mb: 3, mt: 6 }}>
        {isOwnProfile ? (
          <>
            <Button variant="outlined" startIcon={<EditIcon />}>
              Edit Profile
            </Button>
            <IconButton>
              <SettingsIcon />
            </IconButton>
          </>
        ) : (
          <>
            <Button variant="outlined" startIcon={<MessageIcon />} onClick={handleMessage}>
              Message
            </Button>
            <Button
              variant={isFollowing ? 'outlined' : 'contained'}
              onClick={handleFollow}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </Button>
            <IconButton onClick={handleShare}>
              <ShareIcon />
            </IconButton>
          </>
        )}
      </Box>

      {/* Profile Info */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {profile.bio}
          </Typography>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <LocationIcon fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {profile.location}
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <CalendarIcon fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                Joined {formatDate(profile.joinDate)}
              </Typography>
            </Box>
          </Box>

          {/* Badges */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            {profile.badges.map((badge, index) => (
              <Chip
                key={index}
                label={badge}
                color="primary"
                size="small"
                variant="outlined"
              />
            ))}
          </Box>

          {/* Stats */}
          <Grid container spacing={2}>
            <Grid size={{ xs: 6, sm: 2 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {formatNumber(profile.stats.listings)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Listings
                </Typography>
              </Box>
            </Grid>
            
            <Grid size={{ xs: 6, sm: 2 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {formatNumber(profile.stats.followers)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Followers
                </Typography>
              </Box>
            </Grid>
            
            <Grid size={{ xs: 6, sm: 2 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {formatNumber(profile.stats.following)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Following
                </Typography>
              </Box>
            </Grid>
            
            <Grid size={{ xs: 6, sm: 2 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {formatNumber(profile.stats.likes)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Likes
                </Typography>
              </Box>
            </Grid>
            
            <Grid size={{ xs: 6, sm: 2 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {profile.stats.rating.toFixed(1)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Rating
                </Typography>
              </Box>
            </Grid>
            
            <Grid size={{ xs: 6, sm: 2 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {formatNumber(profile.stats.reviews)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Reviews
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Card>
        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          indicatorColor="primary"
          textColor="primary"
          variant={isMobile ? 'scrollable' : 'standard'}
          scrollButtons="auto"
        >
          <Tab label="Listings" />
          <Tab label="Activity" />
          <Tab label="Reviews" />
          <Tab label="Following" />
        </Tabs>

        <CardContent sx={{ p: 0 }}>
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Recent Listings
              </Typography>
              <Grid container spacing={2}>
                {profile.listings.map((listing) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={listing.id}>
                    <Card sx={{ height: '100%' }}>
                      <Box
                        component="img"
                        src={listing.images?.[0] || 'https://via.placeholder.com/300x200'}
                        alt={listing.title}
                        sx={{
                          width: '100%',
                          height: 150,
                          objectFit: 'cover',
                        }}
                      />
                      <CardContent sx={{ p: 2 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                          {listing.title}
                        </Typography>
                        <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                          €{listing.price?.toLocaleString()}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Recent Activity
              </Typography>
              <List>
                {profile.recentActivity.map((activity, index) => (
                  <ListItem key={index} divider>
                    <ListItemText
                      primary={activity.text}
                      secondary={activity.timestamp}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}

          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Reviews
              </Typography>
              <Typography variant="body2" color="text.secondary">
                No reviews yet.
              </Typography>
            </Box>
          )}

          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Following
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Following {formatNumber(profile.stats.following)} users.
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default SocialProfile;
