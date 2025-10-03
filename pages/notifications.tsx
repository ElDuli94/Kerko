import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
  IconButton,
  Button,
  Divider,
  Badge,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  MarkEmailRead as MarkReadIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import { useUser } from '../contexts/UserContext';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface Notification {
  id: string;
  type: 'message' | 'favorite' | 'view' | 'system' | 'promotion';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  starred: boolean;
  actionUrl?: string;
  icon?: string;
  color?: string;
}

const NotificationsPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const router = useRouter();
  
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread' | 'starred'>('all');

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    // Mock notifications data
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'message',
        title: 'New message from Ana Kovačević',
        message: 'Hi! I\'m interested in your BMW X5. Is it still available?',
        timestamp: '2024-01-15T10:30:00Z',
        read: false,
        starred: false,
        actionUrl: '/messages',
        icon: '💬',
        color: 'primary',
      },
      {
        id: '2',
        type: 'favorite',
        title: 'Your listing was favorited',
        message: 'Someone added your "iPhone 14 Pro Max" to their favorites',
        timestamp: '2024-01-15T09:15:00Z',
        read: false,
        starred: true,
        actionUrl: '/cars/5',
        icon: '❤️',
        color: 'error',
      },
      {
        id: '3',
        type: 'view',
        title: 'High view count on your listing',
        message: 'Your "Modern apartment in Zagreb" has reached 50+ views!',
        timestamp: '2024-01-14T16:45:00Z',
        read: true,
        starred: false,
        actionUrl: '/real-estate/2',
        icon: '👁️',
        color: 'info',
      },
      {
        id: '4',
        type: 'system',
        title: 'Welcome to Kerko!',
        message: 'Thanks for joining our marketplace. Start by creating your first listing!',
        timestamp: '2024-01-13T12:00:00Z',
        read: true,
        starred: false,
        actionUrl: '/create-listing',
        icon: '🎉',
        color: 'success',
      },
      {
        id: '5',
        type: 'promotion',
        title: 'Boost your listing visibility',
        message: 'Make your listing stand out with our featured promotion. Limited time offer!',
        timestamp: '2024-01-12T14:20:00Z',
        read: true,
        starred: false,
        actionUrl: '/promotions',
        icon: '🚀',
        color: 'warning',
      },
      {
        id: '6',
        type: 'message',
        title: 'New message from Dženan Hadžić',
        message: 'Could you send me more photos of the apartment?',
        timestamp: '2024-01-12T11:30:00Z',
        read: true,
        starred: false,
        actionUrl: '/messages',
        icon: '💬',
        color: 'primary',
      },
    ];
    
    setNotifications(mockNotifications);
  }, []);

  const handleNotificationClick = (notification: Notification) => {
    // Mark as read
    setNotifications(prev => 
      prev.map(n => 
        n.id === notification.id ? { ...n, read: true } : n
      )
    );

    // Navigate to action URL if available
    if (notification.actionUrl) {
      router.push(notification.actionUrl);
    }
  };

  const handleStarNotification = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => 
        n.id === notificationId ? { ...n, starred: !n.starred } : n
      )
    );
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const handleDeleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'message': return 'primary';
      case 'favorite': return 'error';
      case 'view': return 'info';
      case 'system': return 'success';
      case 'promotion': return 'warning';
      default: return 'default';
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    switch (filter) {
      case 'unread': return !notification.read;
      case 'starred': return notification.starred;
      default: return true;
    }
  });

  const unreadCount = notifications.filter(n => !n.read).length;
  const starredCount = notifications.filter(n => n.starred).length;

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Notifications - Kerko</title>
        <meta name="description" content="Manage your notifications on Kerko marketplace." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="md">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                  Notifications
                  {unreadCount > 0 && (
                    <Chip 
                      label={unreadCount} 
                      color="primary" 
                      size="small" 
                      sx={{ ml: 2 }} 
                    />
                  )}
                </Typography>
                {unreadCount > 0 && (
                  <Button
                    variant="outlined"
                    startIcon={<MarkReadIcon />}
                    onClick={handleMarkAllRead}
                    size="small"
                  >
                    Mark all as read
                  </Button>
                )}
              </Box>
              <Typography variant="body1" color="text.secondary">
                Stay updated with your marketplace activity.
              </Typography>
            </Box>

            {/* Filter Tabs */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant={filter === 'all' ? 'contained' : 'outlined'}
                  onClick={() => setFilter('all')}
                  size="small"
                >
                  All ({notifications.length})
                </Button>
                <Button
                  variant={filter === 'unread' ? 'contained' : 'outlined'}
                  onClick={() => setFilter('unread')}
                  size="small"
                >
                  Unread ({unreadCount})
                </Button>
                <Button
                  variant={filter === 'starred' ? 'contained' : 'outlined'}
                  onClick={() => setFilter('starred')}
                  size="small"
                >
                  Starred ({starredCount})
                </Button>
              </Box>
            </Box>

            {/* Notifications List */}
            <Paper>
              {filteredNotifications.length > 0 ? (
                <List>
                  {filteredNotifications.map((notification, index) => (
                    <React.Fragment key={notification.id}>
                      <ListItem
                        onClick={() => handleNotificationClick(notification)}
                        sx={{
                          cursor: 'pointer',
                          bgcolor: notification.read ? 'transparent' : 'action.hover',
                          '&:hover': {
                            bgcolor: 'action.selected',
                          },
                        }}
                      >
                        <ListItemAvatar>
                          <Badge
                            color="primary"
                            variant="dot"
                            invisible={notification.read}
                          >
                            <Avatar sx={{ bgcolor: `${getTypeColor(notification.type)}.main` }}>
                              {notification.icon}
                            </Avatar>
                          </Badge>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Typography
                                variant="subtitle1"
                                sx={{ 
                                  fontWeight: notification.read ? 'normal' : 'bold',
                                  color: notification.read ? 'text.secondary' : 'text.primary'
                                }}
                              >
                                {notification.title}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <IconButton
                                  size="small"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleStarNotification(notification.id);
                                  }}
                                >
                                  {notification.starred ? (
                                    <StarIcon sx={{ fontSize: 16, color: 'warning.main' }} />
                                  ) : (
                                    <StarBorderIcon sx={{ fontSize: 16 }} />
                                  )}
                                </IconButton>
                                <IconButton
                                  size="small"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteNotification(notification.id);
                                  }}
                                >
                                  <DeleteIcon sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Box>
                            </Box>
                          }
                          secondary={
                            <Box>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mb: 0.5 }}
                              >
                                {notification.message}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {new Date(notification.timestamp).toLocaleString()}
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItem>
                      {index < filteredNotifications.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <NotificationsIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                    No notifications
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {filter === 'unread' 
                      ? 'You\'re all caught up! No unread notifications.'
                      : filter === 'starred'
                      ? 'No starred notifications yet.'
                      : 'You\'ll see notifications about your listings and messages here.'
                    }
                  </Typography>
                </Box>
              )}
            </Paper>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default NotificationsPage;
