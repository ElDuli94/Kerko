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
  TextField,
  IconButton,
  Divider,
  Badge,
  Grid,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  MoreVert as MoreVertIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import { useUser } from '../contexts/UserContext';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface Message {
  id: string;
  sender: {
    id: string;
    name: string;
    avatar?: string;
  };
  recipient: {
    id: string;
    name: string;
    avatar?: string;
  };
  subject: string;
  content: string;
  timestamp: string;
  read: boolean;
  starred: boolean;
  listing?: {
    id: string;
    title: string;
    image: string;
  };
}

const MessagesPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const router = useRouter();
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    // Mock messages data
    const mockMessages: Message[] = [
      {
        id: '1',
        sender: {
          id: 'user2',
          name: 'Ana Kovačević',
          avatar: 'A',
        },
        recipient: {
          id: user?.id || 'user1',
          name: user?.name || 'You',
        },
        subject: 'Interested in your BMW X5',
        content: 'Hi! I saw your BMW X5 listing and I\'m very interested. Is it still available? Could we arrange a viewing?',
        timestamp: '2024-01-15T10:30:00Z',
        read: false,
        starred: false,
        listing: {
          id: '1',
          title: '2019 BMW X5 xDrive30d',
          image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=200',
        },
      },
      {
        id: '2',
        sender: {
          id: 'user3',
          name: 'Dženan Hadžić',
          avatar: 'D',
        },
        recipient: {
          id: user?.id || 'user1',
          name: user?.name || 'You',
        },
        subject: 'Question about the apartment',
        content: 'Hello! I have a few questions about the apartment in Zagreb. What floor is it on and does it have parking?',
        timestamp: '2024-01-14T14:20:00Z',
        read: true,
        starred: true,
        listing: {
          id: '2',
          title: 'Modern 3-bedroom apartment in Zagreb center',
          image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=200',
        },
      },
      {
        id: '3',
        sender: {
          id: 'user4',
          name: 'Petar Stojanovski',
          avatar: 'P',
        },
        recipient: {
          id: user?.id || 'user1',
          name: user?.name || 'You',
        },
        subject: 'iPhone 14 Pro Max - Still available?',
        content: 'Is the iPhone still available? I can pick it up today if possible.',
        timestamp: '2024-01-13T09:15:00Z',
        read: true,
        starred: false,
        listing: {
          id: '5',
          title: 'iPhone 14 Pro Max 256GB - Unlocked',
          image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200',
        },
      },
    ];
    
    setMessages(mockMessages);
  }, [user]);

  const handleMessageClick = (message: Message) => {
    setSelectedMessage(message);
    // Mark as read
    setMessages(prev => 
      prev.map(m => 
        m.id === message.id ? { ...m, read: true } : m
      )
    );
  };

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedMessage) {
      // Here you would typically send the message
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const handleStarMessage = (messageId: string) => {
    setMessages(prev => 
      prev.map(m => 
        m.id === messageId ? { ...m, starred: !m.starred } : m
      )
    );
  };

  const filteredMessages = messages.filter(message =>
    message.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.sender.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const unreadCount = messages.filter(m => !m.read).length;

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Messages - Kerko</title>
        <meta name="description" content="Manage your messages on Kerko marketplace." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
                Messages
                {unreadCount > 0 && (
                  <Chip 
                    label={unreadCount} 
                    color="primary" 
                    size="small" 
                    sx={{ ml: 2 }} 
                  />
                )}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Communicate with buyers and sellers.
              </Typography>
            </Box>

            <Grid container spacing={3}>
              {/* Messages List */}
              <Grid size={{ xs: 12, md: 4 }}>
                <Paper sx={{ height: '70vh', overflow: 'hidden' }}>
                  {/* Search */}
                  <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Search messages..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </Box>

                  {/* Messages */}
                  <List sx={{ height: 'calc(100% - 80px)', overflow: 'auto' }}>
                    {filteredMessages.map((message) => (
                      <ListItem
                        key={message.id}
                        onClick={() => handleMessageClick(message)}
                        sx={{
                          cursor: 'pointer',
                          borderLeft: selectedMessage?.id === message.id ? 4 : 0,
                          borderLeftColor: 'primary.main',
                          bgcolor: selectedMessage?.id === message.id ? 'action.selected' : 'transparent',
                        }}
                      >
                        <ListItemAvatar>
                          <Badge
                            color="primary"
                            variant="dot"
                            invisible={message.read}
                          >
                            <Avatar sx={{ bgcolor: 'primary.main' }}>
                              {message.sender.avatar}
                            </Avatar>
                          </Badge>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Typography
                                variant="subtitle2"
                                sx={{ 
                                  fontWeight: message.read ? 'normal' : 'bold',
                                  color: message.read ? 'text.secondary' : 'text.primary'
                                }}
                              >
                                {message.sender.name}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                {message.starred && <StarIcon sx={{ fontSize: 16, color: 'warning.main' }} />}
                                <Typography variant="caption" color="text.secondary">
                                  {new Date(message.timestamp).toLocaleDateString()}
                                </Typography>
                              </Box>
                            </Box>
                          }
                          secondary={
                            <Box>
                              <Typography
                                variant="body2"
                                sx={{ 
                                  fontWeight: message.read ? 'normal' : 'bold',
                                  color: message.read ? 'text.secondary' : 'text.primary',
                                  mb: 0.5
                                }}
                              >
                                {message.subject}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                  display: '-webkit-box',
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden',
                                }}
                              >
                                {message.content}
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </Paper>
              </Grid>

              {/* Message Content */}
              <Grid size={{ xs: 12, md: 8 }}>
                {selectedMessage ? (
                  <Paper sx={{ height: '70vh', display: 'flex', flexDirection: 'column' }}>
                    {/* Message Header */}
                    <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                          {selectedMessage.subject}
                        </Typography>
                        <Box>
                          <IconButton
                            onClick={() => handleStarMessage(selectedMessage.id)}
                            size="small"
                          >
                            {selectedMessage.starred ? (
                              <StarIcon color="warning" />
                            ) : (
                              <StarBorderIcon />
                            )}
                          </IconButton>
                          <IconButton size="small">
                            <MoreVertIcon />
                          </IconButton>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                          {selectedMessage.sender.avatar}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                            {selectedMessage.sender.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(selectedMessage.timestamp).toLocaleString()}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>

                    {/* Listing Info */}
                    {selectedMessage.listing && (
                      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider', bgcolor: 'grey.50' }}>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          About this listing:
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box
                            component="img"
                            src={selectedMessage.listing.image}
                            alt={selectedMessage.listing.title}
                            sx={{
                              width: 60,
                              height: 60,
                              objectFit: 'cover',
                              borderRadius: 1,
                            }}
                          />
                          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                            {selectedMessage.listing.title}
                          </Typography>
                        </Box>
                      </Box>
                    )}

                    {/* Message Content */}
                    <Box sx={{ flexGrow: 1, p: 2, overflow: 'auto' }}>
                      <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                        {selectedMessage.content}
                      </Typography>
                    </Box>

                    {/* Reply */}
                    <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <TextField
                          fullWidth
                          multiline
                          rows={2}
                          placeholder="Type your reply..."
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                        />
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                          <IconButton size="small">
                            <AttachFileIcon />
                          </IconButton>
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={handleSendMessage}
                            disabled={!newMessage.trim()}
                          >
                            <SendIcon />
                          </IconButton>
                        </Box>
                      </Box>
                    </Box>
                  </Paper>
                ) : (
                  <Paper sx={{ height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                        Select a message to view
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Choose a conversation from the list to start messaging
                      </Typography>
                    </Box>
                  </Paper>
                )}
              </Grid>
            </Grid>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default MessagesPage;
