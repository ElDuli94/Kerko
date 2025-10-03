import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Avatar,
  IconButton,
  Button,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Tabs,
  Tab,
  useTheme,
  useMediaQuery,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Comment as CommentIcon,
  Share as ShareIcon,
  Visibility as VisibilityIcon,
  TrendingUp as TrendingUpIcon,
  PersonAdd as FollowIcon,
  PersonRemove as UnfollowIcon,
  MoreVert as MoreIcon,
  FilterList as FilterIcon,
  Sort as SortIcon,
} from '@mui/icons-material';
import { useUser } from '../contexts/UserContext';
import { useGamification } from '../contexts/GamificationContext';
import listingsData from '../mock-data/listings.json';

interface SocialPost {
  id: string;
  type: 'listing' | 'activity' | 'achievement';
  user: {
    id: string;
    name: string;
    avatar: string;
    verified: boolean;
    followers: number;
  };
  content: {
    title: string;
    description: string;
    image?: string;
    listingId?: string;
    category?: string;
  };
  stats: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
  };
  timestamp: string;
  isLiked: boolean;
  isFollowing: boolean;
}

interface SocialFeedProps {
  height?: number;
  showFilters?: boolean;
}

const SocialFeed: React.FC<SocialFeedProps> = ({ height = 600, showFilters = true }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const { addPoints, updateStats } = useGamification();
  
  const [activeTab, setActiveTab] = useState(0);
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // Generate mock social posts
  useEffect(() => {
    const generateMockPosts = (): SocialPost[] => {
      const mockUsers = [
        { id: 'user1', name: 'Ana Kovačević', avatar: 'https://i.pravatar.cc/150?img=1', verified: true, followers: 1250 },
        { id: 'user2', name: 'Marko Petrović', avatar: 'https://i.pravatar.cc/150?img=2', verified: false, followers: 850 },
        { id: 'user3', name: 'Elena Popescu', avatar: 'https://i.pravatar.cc/150?img=3', verified: true, followers: 2100 },
        { id: 'user4', name: 'Dimitrije Stojanović', avatar: 'https://i.pravatar.cc/150?img=4', verified: false, followers: 450 },
        { id: 'user5', name: 'Sofia Marinova', avatar: 'https://i.pravatar.cc/150?img=5', verified: true, followers: 1800 },
      ];

      const activities = [
        'just listed a new item',
        'sold an item',
        'favorited an item',
        'shared a listing',
        'achieved a new badge',
        'reached a milestone',
      ];

      return listingsData.listings.slice(0, 10).map((listing, index) => {
        const user = mockUsers[index % mockUsers.length];
        const activity = activities[index % activities.length];
        
        return {
          id: `post-${listing.id}`,
          type: index % 3 === 0 ? 'listing' : index % 3 === 1 ? 'activity' : 'achievement',
          user,
          content: {
            title: listing.title,
            description: listing.description || `Check out this amazing ${listing.category} item!`,
            image: listing.images?.[0],
            listingId: listing.id,
            category: listing.category,
          },
          stats: {
            likes: Math.floor(Math.random() * 50) + 5,
            comments: Math.floor(Math.random() * 20) + 1,
            shares: Math.floor(Math.random() * 15) + 1,
            views: Math.floor(Math.random() * 500) + 50,
          },
          timestamp: `${Math.floor(Math.random() * 24)} hours ago`,
          isLiked: Math.random() > 0.7,
          isFollowing: Math.random() > 0.5,
        };
      });
    };

    setLoading(true);
    setTimeout(() => {
      setPosts(generateMockPosts());
      setLoading(false);
    }, 1000);
  }, [filter]);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          stats: {
            ...post.stats,
            likes: post.isLiked ? post.stats.likes - 1 : post.stats.likes + 1,
          },
        };
      }
      return post;
    }));
    
    addPoints(2, 'Liked social post');
  };

  const handleFollow = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isFollowing: !post.isFollowing,
          user: {
            ...post.user,
            followers: post.isFollowing ? post.user.followers - 1 : post.user.followers + 1,
          },
        };
      }
      return post;
    }));
    
    addPoints(3, 'Followed user');
  };

  const handleShare = (postId: string) => {
    const post = posts.find(p => p.id === postId);
    if (post) {
      if (navigator.share) {
        navigator.share({
          title: post.content.title,
          text: post.content.description,
          url: `${window.location.origin}/${post.content.category}/${post.content.listingId}`,
        });
      } else {
        navigator.clipboard.writeText(`${window.location.origin}/${post.content.category}/${post.content.listingId}`);
      }
      
      setPosts(prev => prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            stats: { ...p.stats, shares: p.stats.shares + 1 },
          };
        }
        return p;
      }));
      
      addPoints(5, 'Shared social post');
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'listing':
        return '🏷️';
      case 'activity':
        return '📝';
      case 'achievement':
        return '🏆';
      default:
        return '📄';
    }
  };

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'listing':
        return 'primary';
      case 'activity':
        return 'secondary';
      case 'achievement':
        return 'success';
      default:
        return 'default';
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: height, py: 4 }}>
        <Typography variant="h6" color="text.secondary">Loading social feed...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      {showFilters && (
        <Box sx={{ mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            indicatorColor="primary"
            textColor="primary"
            variant={isMobile ? 'scrollable' : 'standard'}
            scrollButtons="auto"
          >
            <Tab label="All Posts" />
            <Tab label="Listings" />
            <Tab label="Activities" />
            <Tab label="Achievements" />
          </Tabs>
        </Box>
      )}

      <Box sx={{ height: height, overflowY: 'auto' }}>
        {posts
          .filter(post => {
            if (activeTab === 0) return true;
            if (activeTab === 1) return post.type === 'listing';
            if (activeTab === 2) return post.type === 'activity';
            if (activeTab === 3) return post.type === 'achievement';
            return true;
          })
          .map((post, index) => (
            <Card key={post.id} sx={{ mb: 2, boxShadow: theme.shadows[2] }}>
              <CardContent sx={{ p: 2 }}>
                {/* Post Header */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar src={post.user.avatar} alt={post.user.name} />
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                          {post.user.name}
                        </Typography>
                        {post.user.verified && (
                          <Chip label="Verified" size="small" color="primary" />
                        )}
                      </Box>
                      <Typography variant="caption" color="text.secondary">
                        {post.timestamp}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={getPostTypeIcon(post.type)}
                      color={getPostTypeColor(post.type) as any}
                      size="small"
                    />
                    <IconButton size="small">
                      <MoreIcon />
                    </IconButton>
                  </Box>
                </Box>

                {/* Post Content */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {post.content.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {post.content.description}
                  </Typography>
                  
                  {post.content.image && (
                    <Box
                      component="img"
                      src={post.content.image}
                      alt={post.content.title}
                      sx={{
                        width: '100%',
                        maxHeight: 300,
                        objectFit: 'cover',
                        borderRadius: 2,
                        mb: 2,
                      }}
                    />
                  )}
                </Box>

                {/* Post Stats */}
                <Box sx={{ display: 'flex', gap: 3, mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <VisibilityIcon fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary">
                      {formatNumber(post.stats.views)} views
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <ShareIcon fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary">
                      {formatNumber(post.stats.shares)} shares
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Typography variant="caption" color="text.secondary">
                      {formatNumber(post.user.followers)} followers
                    </Typography>
                  </Box>
                </Box>
              </CardContent>

              <CardActions sx={{ px: 2, pb: 2 }}>
                <Box sx={{ display: 'flex', gap: 1, flexGrow: 1 }}>
                  <Tooltip title={post.isLiked ? 'Unlike' : 'Like'}>
                    <IconButton
                      onClick={() => handleLike(post.id)}
                      color={post.isLiked ? 'error' : 'default'}
                      disabled={!isAuthenticated}
                    >
                      <Badge badgeContent={post.stats.likes} color="error">
                        {post.isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                      </Badge>
                    </IconButton>
                  </Tooltip>
                  
                  <Tooltip title="Comment">
                    <IconButton disabled={!isAuthenticated}>
                      <Badge badgeContent={post.stats.comments} color="primary">
                        <CommentIcon />
                      </Badge>
                    </IconButton>
                  </Tooltip>
                  
                  <Tooltip title="Share">
                    <IconButton onClick={() => handleShare(post.id)}>
                      <ShareIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
                
                {isAuthenticated && (
                  <Button
                    variant={post.isFollowing ? 'outlined' : 'contained'}
                    size="small"
                    startIcon={post.isFollowing ? <UnfollowIcon /> : <FollowIcon />}
                    onClick={() => handleFollow(post.id)}
                    sx={{ textTransform: 'none' }}
                  >
                    {post.isFollowing ? 'Following' : 'Follow'}
                  </Button>
                )}
              </CardActions>
            </Card>
          ))}
      </Box>
    </Box>
  );
};

export default SocialFeed;


