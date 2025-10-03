import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemSecondaryAction,
  IconButton,
  Avatar,
  Chip,
  Button,
  Divider,
  Badge,
  useTheme,
  useMediaQuery,
  Tooltip,
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  Comment as CommentIcon,
  Share as ShareIcon,
  PersonAdd as FollowIcon,
  Store as StoreIcon,
  Message as MessageIcon,
  Notifications as NotificationsIcon,
  NotificationsOff as NotificationsOffIcon,
  MarkEmailRead as MarkReadIcon,
  Delete as DeleteIcon,
  MoreVert as MoreIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import { useUser } from '../contexts/UserContext';
import { useGamification } from '../contexts/GamificationContext';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'share' | 'follow' | 'message' | 'listing' | 'system';
  title: string;
  message: string;
  user?: {
    id: string;
    name: string;
    avatar: string;
  };
  item?: {
    id: string;
    title: string;
    image?: string;
    category?: string;
  };
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
}

interface SocialNotificationsProps {
  height?: number;
  showFilters?: boolean;
}

const SocialNotifications: React.FC<SocialNotificationsProps> = ({ height = 600, showFilters = true }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const { addPoints, updateStats } = useGamification();
  
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  // Generate mock notifications
  useEffect(() => {
    const generateMockNotifications = (): Notification[] => {
      const mockUsers = [
        { id: 'user1', name: 'Ana Kovačević', avatar: 'https://i.pravatar.cc/150?img=1' },
        { id: 'user2', name: 'Marko Petrović', avatar: 'https://i.pravatar.cc/150?img=2' },
        { id: 'user3', name: 'Elena Popescu', avatar: 'https://i.pravatar.cc/150?img=3' },
        { id: 'user4', name: 'Dimitrije Stojanović', avatar: 'https://i.pravatar.cc/150?img=4' },
        { id: 'user5', name: 'Sofia Marinova', avatar: 'https://i.pravatar.cc/150?img=5' },
      ];

      const mockItems = [
        { id: 'item1', title: 'BMW X5 2020', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300&h=200&fit=crop', category: 'cars' },
        { id: 'item2', title: 'Modern Apartment', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&h=200&fit=crop', category: 'real-estate' },
        { id: 'item3', title: 'Frontend Developer Job', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop', category: 'jobs' },
        { id: 'item4', title: 'Vintage Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop', category: 'marketplace' },
      ];

      const notificationTypes = [
        { type: 'like', title: 'liked your item', message: 'liked your listing' },
        { type: 'comment', title: 'commented on your item', message: 'left a comment on your listing' },
        { type: 'share', title: 'shared your item', message: 'shared your listing with their network' },
        { type: 'follow', title: 'started following you', message: 'is now following you' },
        { type: 'message', title: 'sent you a message', message: 'wants to know more about your item' },
        { type: 'listing', title: 'listed a new item', message: 'just listed something you might like' },
        { type: 'system', title: 'System notification', message: 'Your listing has been approved' },
      ];

      return Array.from({ length: 20 }, (_, index) => {
        const notificationType = notificationTypes[index % notificationTypes.length];
        const user = mockUsers[index % mockUsers.length];
        const item = mockItems[index % mockItems.length];
        
        return {
          id: `notification-${index}`,
          type: notificationType.type as any,
          title: notificationType.title,
          message: notificationType.message,
          user: notificationType.type !== 'system' ? user : undefined,
          item: notificationType.type !== 'follow' ? item : undefined,
          timestamp: `${Math.floor(Math.random() * 24)} hours ago`,
          read: Math.random() > 0.3,
          priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as any,
        };
      });
    };

    setLoading(true);
    setTimeout(() => {
      setNotifications(generateMockNotifications());
      setLoading(false);
    }, 1000);
  }, []);

  const handleMarkAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(notification => 
      notification.id === notificationId 
        ? { ...notification, read: true }
        : notification
    ));
    
    addPoints(1, 'Marked notification as read');
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
    addPoints(5, 'Marked all notifications as read');
  };

  const handleDelete = (notificationId: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== notificationId));
    addPoints(1, 'Deleted notification');
  };

  const handleDeleteAll = () => {
    setNotifications([]);
    addPoints(10, 'Deleted all notifications');
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <FavoriteIcon color="error" />;
      case 'comment':
        return <CommentIcon color="primary" />;
      case 'share':
        return <ShareIcon color="secondary" />;
      case 'follow':
        return <FollowIcon color="success" />;
      case 'message':
        return <MessageIcon color="info" />;
      case 'listing':
        return <StoreIcon color="warning" />;
      case 'system':
        return <NotificationsIcon color="action" />;
      default:
        return <InfoIcon color="action" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'like':
        return 'error';
      case 'comment':
        return 'primary';
      case 'share':
        return 'secondary';
      case 'follow':
        return 'success';
      case 'message':
        return 'info';
      case 'listing':
        return 'warning';
      case 'system':
        return 'default';
      default:
        return 'default';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <ErrorIcon color="error" fontSize="small" />;
      case 'medium':
        return <WarningIcon color="warning" fontSize="small" />;
      case 'low':
        return <InfoIcon color="info" fontSize="small" />;
      default:
        return null;
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.read;
    if (filter === 'read') return notification.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: height, py: 4 }}>
        <Typography variant="h6" color="text.secondary">Loading notifications...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          Notifications
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
          >
            Mark All Read
          </Button>
          <Button
            variant="outlined"
            size="small"
            color="error"
            onClick={handleDeleteAll}
            disabled={notifications.length === 0}
          >
            Delete All
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      {showFilters && (
        <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
          <Chip
            label={`All (${notifications.length})`}
            color={filter === 'all' ? 'primary' : 'default'}
            onClick={() => setFilter('all')}
            clickable
          />
          <Chip
            label={`Unread (${unreadCount})`}
            color={filter === 'unread' ? 'primary' : 'default'}
            onClick={() => setFilter('unread')}
            clickable
          />
          <Chip
            label={`Read (${notifications.length - unreadCount})`}
            color={filter === 'read' ? 'primary' : 'default'}
            onClick={() => setFilter('read')}
            clickable
          />
        </Box>
      )}

      {/* Notifications List */}
      <Card sx={{ height: height, overflow: 'hidden' }}>
        <Box sx={{ height: '100%', overflowY: 'auto' }}>
          {filteredNotifications.length === 0 ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', p: 4 }}>
              <NotificationsOffIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No notifications
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
                {filter === 'unread' 
                  ? 'You have no unread notifications'
                  : filter === 'read'
                  ? 'You have no read notifications'
                  : 'You have no notifications yet'
                }
              </Typography>
            </Box>
          ) : (
            <List>
              {filteredNotifications.map((notification, index) => (
                <React.Fragment key={notification.id}>
                  <ListItem
                    sx={{
                      bgcolor: notification.read ? 'transparent' : 'action.hover',
                      '&:hover': { bgcolor: 'action.selected' },
                    }}
                  >
                    <ListItemAvatar>
                      <Badge
                        badgeContent={getPriorityIcon(notification.priority)}
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                      >
                        <Avatar
                          src={notification.user?.avatar}
                          alt={notification.user?.name}
                          sx={{
                            bgcolor: theme.palette.primary.main,
                          }}
                        >
                          {getNotificationIcon(notification.type)}
                        </Avatar>
                      </Badge>
                    </ListItemAvatar>
                    
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                            {notification.user ? `${notification.user.name} ${notification.title}` : notification.title}
                          </Typography>
                          {!notification.read && (
                            <Chip label="New" size="small" color="primary" />
                          )}
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {notification.message}
                          </Typography>
                          {notification.item && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                              <Box
                                component="img"
                                src={notification.item.image}
                                alt={notification.item.title}
                                sx={{
                                  width: 40,
                                  height: 40,
                                  objectFit: 'cover',
                                  borderRadius: 1,
                                }}
                              />
                              <Typography variant="caption" color="text.secondary">
                                {notification.item.title}
                              </Typography>
                            </Box>
                          )}
                          <Typography variant="caption" color="text.secondary">
                            {notification.timestamp}
                          </Typography>
                        </Box>
                      }
                    />
                    
                    <ListItemSecondaryAction>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        {!notification.read && (
                          <Tooltip title="Mark as read">
                            <IconButton
                              size="small"
                              onClick={() => handleMarkAsRead(notification.id)}
                            >
                              <MarkReadIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                        <Tooltip title="Delete">
                          <IconButton
                            size="small"
                            onClick={() => handleDelete(notification.id)}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </ListItemSecondaryAction>
                  </ListItem>
                  
                  {index < filteredNotifications.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </Box>
      </Card>
    </Box>
  );
};

export default SocialNotifications;
