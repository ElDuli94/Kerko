import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Divider,
  useTheme,
  useMediaQuery,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  Share as ShareIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Comment as CommentIcon,
  Visibility as VisibilityIcon,
  PersonAdd as FollowIcon,
  PersonRemove as UnfollowIcon,
  ThumbUp as LikeIcon,
  ThumbDown as DislikeIcon,
  Reply as ReplyIcon,
  MoreVert as MoreIcon,
  Send as SendIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  Chat as ChatIcon,
} from '@mui/icons-material';
import { useUser } from '../contexts/UserContext';
import { useGamification } from '../contexts/GamificationContext';

interface SocialFeaturesProps {
  listing: any;
  onSocialAction?: (action: string, data: any) => void;
}

interface Comment {
  id: string;
  user: {
    id: string;
    name: string;
    avatar: string;
    verified: boolean;
  };
  text: string;
  timestamp: string;
  likes: number;
  replies: Comment[];
}

interface SocialStats {
  likes: number;
  shares: number;
  views: number;
  comments: number;
  followers: number;
  isLiked: boolean;
  isFollowing: boolean;
}

const SocialFeatures: React.FC<SocialFeaturesProps> = ({ listing, onSocialAction }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const { addPoints, updateStats } = useGamification();
  
  const [socialStats, setSocialStats] = useState<SocialStats>({
    likes: Math.floor(Math.random() * 100) + 10,
    shares: Math.floor(Math.random() * 50) + 5,
    views: Math.floor(Math.random() * 1000) + 100,
    comments: Math.floor(Math.random() * 20) + 2,
    followers: Math.floor(Math.random() * 500) + 50,
    isLiked: false,
    isFollowing: false,
  });
  
  const [comments, setComments] = useState<Comment[]>([]);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [shareMessage, setShareMessage] = useState('');

  // Mock comments data
  useEffect(() => {
    const mockComments: Comment[] = [
      {
        id: '1',
        user: {
          id: 'user1',
          name: 'Ana Kovačević',
          avatar: 'https://i.pravatar.cc/150?img=1',
          verified: true,
        },
        text: 'Great item! Is it still available?',
        timestamp: '2 hours ago',
        likes: 5,
        replies: [],
      },
      {
        id: '2',
        user: {
          id: 'user2',
          name: 'Marko Petrović',
          avatar: 'https://i.pravatar.cc/150?img=2',
          verified: false,
        },
        text: 'Perfect condition, exactly what I was looking for!',
        timestamp: '1 hour ago',
        likes: 3,
        replies: [
          {
            id: '2-1',
            user: {
              id: 'user3',
              name: 'Elena Popescu',
              avatar: 'https://i.pravatar.cc/150?img=3',
              verified: true,
            },
            text: 'I agree! The seller is very professional.',
            timestamp: '30 minutes ago',
            likes: 2,
            replies: [],
          },
        ],
      },
    ];
    setComments(mockComments);
  }, []);

  const handleLike = () => {
    setSocialStats(prev => ({
      ...prev,
      isLiked: !prev.isLiked,
      likes: prev.isLiked ? prev.likes - 1 : prev.likes + 1,
    }));
    
    addPoints(2, socialStats.isLiked ? 'Unliked item' : 'Liked item');
    updateStats({ itemsFavorited: 1 });
    
    if (onSocialAction) {
      onSocialAction('like', { listingId: listing.id, liked: !socialStats.isLiked });
    }
  };

  const handleShare = () => {
    setShowShareDialog(true);
  };

  const handleShareSubmit = () => {
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: shareMessage || `Check out this ${listing.category} on Kerko!`,
        url: `${window.location.origin}/${listing.category}/${listing.id}`,
      }).then(() => {
        setSocialStats(prev => ({ ...prev, shares: prev.shares + 1 }));
        addPoints(5, 'Shared item');
        setShowShareDialog(false);
        setShareMessage('');
      }).catch((error) => console.error('Error sharing:', error));
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(`${window.location.origin}/${listing.category}/${listing.id}`);
      setSocialStats(prev => ({ ...prev, shares: prev.shares + 1 }));
      addPoints(5, 'Shared item');
      setShowShareDialog(false);
      setShareMessage('');
    }
  };

  const handleFollow = () => {
    setSocialStats(prev => ({
      ...prev,
      isFollowing: !prev.isFollowing,
      followers: prev.isFollowing ? prev.followers - 1 : prev.followers + 1,
    }));
    
    addPoints(3, socialStats.isFollowing ? 'Unfollowed user' : 'Followed user');
    
    if (onSocialAction) {
      onSocialAction('follow', { userId: listing.seller.id, following: !socialStats.isFollowing });
    }
  };

  const handleComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        user: {
          id: user?.id || 'current-user',
          name: user?.name || 'You',
          avatar: user?.avatar || 'https://i.pravatar.cc/150?img=4',
          verified: false,
        },
        text: newComment,
        timestamp: 'Just now',
        likes: 0,
        replies: [],
      };
      
      setComments(prev => [comment, ...prev]);
      setSocialStats(prev => ({ ...prev, comments: prev.comments + 1 }));
      setNewComment('');
      
      addPoints(3, 'Commented on item');
      updateStats({ messagesSent: 1 });
      
      if (onSocialAction) {
        onSocialAction('comment', { listingId: listing.id, comment });
      }
    }
  };

  const handleCommentLike = (commentId: string) => {
    setComments(prev => prev.map(comment => {
      if (comment.id === commentId) {
        return { ...comment, likes: comment.likes + 1 };
      }
      return comment;
    }));
    
    addPoints(1, 'Liked comment');
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <Box>
      {/* Social Stats */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Social Activity
            </Typography>
            <Chip
              label="Trending"
              color="success"
              size="small"
              icon={<TrendingUpIcon />}
            />
          </Box>
          
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <VisibilityIcon color="action" fontSize="small" />
              <Typography variant="body2" color="text.secondary">
                {formatNumber(socialStats.views)} views
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ShareIcon color="action" fontSize="small" />
              <Typography variant="body2" color="text.secondary">
                {formatNumber(socialStats.shares)} shares
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PeopleIcon color="action" fontSize="small" />
              <Typography variant="body2" color="text.secondary">
                {formatNumber(socialStats.followers)} followers
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Social Actions */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Tooltip title={socialStats.isLiked ? 'Unlike' : 'Like'}>
                <IconButton
                  onClick={handleLike}
                  color={socialStats.isLiked ? 'error' : 'default'}
                  disabled={!isAuthenticated}
                >
                  <Badge badgeContent={socialStats.likes} color="error">
                    {socialStats.isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </Badge>
                </IconButton>
              </Tooltip>
              
              <Tooltip title="Share">
                <IconButton onClick={handleShare}>
                  <ShareIcon />
                </IconButton>
              </Tooltip>
              
              <Tooltip title="Comments">
                <IconButton onClick={() => setShowComments(!showComments)}>
                  <Badge badgeContent={socialStats.comments} color="primary">
                    <CommentIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
            </Box>
            
            {isAuthenticated && (
              <Button
                variant={socialStats.isFollowing ? 'outlined' : 'contained'}
                size="small"
                startIcon={socialStats.isFollowing ? <UnfollowIcon /> : <FollowIcon />}
                onClick={handleFollow}
                sx={{ textTransform: 'none' }}
              >
                {socialStats.isFollowing ? 'Following' : 'Follow'}
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Comments Section */}
      {showComments && (
        <Card sx={{ mb: 2 }}>
          <CardContent sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Comments ({socialStats.comments})
            </Typography>
            
            {/* Add Comment */}
            {isAuthenticated && (
              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <TextField
                  fullWidth
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  size="small"
                  multiline
                  maxRows={3}
                />
                <IconButton
                  onClick={handleComment}
                  disabled={!newComment.trim()}
                  color="primary"
                >
                  <SendIcon />
                </IconButton>
              </Box>
            )}
            
            {/* Comments List */}
            <List>
              {comments.map((comment, index) => (
                <React.Fragment key={comment.id}>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar src={comment.user.avatar} alt={comment.user.name} />
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                            {comment.user.name}
                          </Typography>
                          {comment.user.verified && (
                            <Chip label="Verified" size="small" color="primary" />
                          )}
                          <Typography variant="caption" color="text.secondary">
                            {comment.timestamp}
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            {comment.text}
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            <IconButton
                              size="small"
                              onClick={() => handleCommentLike(comment.id)}
                            >
                              <LikeIcon fontSize="small" />
                            </IconButton>
                            <Typography variant="caption" color="text.secondary">
                              {comment.likes} likes
                            </Typography>
                          </Box>
                        </Box>
                      }
                    />
                  </ListItem>
                  
                  {/* Replies */}
                  {comment.replies.map((reply) => (
                    <ListItem key={reply.id} sx={{ px: 0, pl: 4 }}>
                      <ListItemAvatar>
                        <Avatar src={reply.user.avatar} alt={reply.user.name} sx={{ width: 32, height: 32 }} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                              {reply.user.name}
                            </Typography>
                            {reply.user.verified && (
                              <Chip label="Verified" size="small" color="primary" />
                            )}
                            <Typography variant="caption" color="text.secondary">
                              {reply.timestamp}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              {reply.text}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1 }}>
                              <IconButton
                                size="small"
                                onClick={() => handleCommentLike(reply.id)}
                              >
                                <LikeIcon fontSize="small" />
                              </IconButton>
                              <Typography variant="caption" color="text.secondary">
                                {reply.likes} likes
                              </Typography>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                  
                  {index < comments.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </CardContent>
        </Card>
      )}

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onClose={() => setShowShareDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Share this item</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Add a message (optional)"
            value={shareMessage}
            onChange={(e) => setShareMessage(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowShareDialog(false)}>Cancel</Button>
          <Button onClick={handleShareSubmit} variant="contained">
            Share
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SocialFeatures;
