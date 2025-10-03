import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Paper,
  TextField,
  IconButton,
  Typography,
  Avatar,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  useTheme,
  useMediaQuery,
  Fade,
  Slide,
} from '@mui/material';
import {
  Send as SendIcon,
  SmartToy as BotIcon,
  Person as PersonIcon,
  Close as CloseIcon,
  Minimize as MinimizeIcon,
  Help as HelpIcon,
  Search as SearchIcon,
  ShoppingCart as ShoppingIcon,
  Home as HomeIcon,
  DirectionsCar as CarIcon,
  Work as WorkIcon,
  Star as StarIcon,
  ThumbUp as ThumbUpIcon,
  ThumbDown as ThumbDownIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useUser } from '../contexts/UserContext';
import { useGamification } from '../contexts/GamificationContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type: 'text' | 'suggestion' | 'quick_reply';
  suggestions?: string[];
  quickReplies?: string[];
}

interface AIChatbotProps {
  open: boolean;
  onClose: () => void;
  initialMessage?: string;
}

const AIChatbot: React.FC<AIChatbotProps> = ({ open, onClose, initialMessage }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const { addPoints, updateStats } = useGamification();
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Quick reply options
  const quickReplies = [
    'How do I create a listing?',
    'How to contact a seller?',
    'What are the fees?',
    'How to verify my account?',
    'Report a problem',
    'Market trends',
  ];

  // Common suggestions
  const suggestions = [
    'Help with selling',
    'Buying guide',
    'Account settings',
    'Payment methods',
    'Safety tips',
    'Contact support',
  ];

  useEffect(() => {
    if (open) {
      // Initialize with welcome message
      if (messages.length === 0) {
        const welcomeMessage: Message = {
          id: '1',
          text: `Hello${user?.name ? ` ${user.name}` : ''}! I'm your AI assistant. How can I help you today?`,
          sender: 'bot',
          timestamp: new Date(),
          type: 'text',
          suggestions: suggestions,
        };
        setMessages([welcomeMessage]);
      }
      
      // Handle initial message
      if (initialMessage) {
        setInputValue(initialMessage);
        handleSendMessage(initialMessage);
      }
    }
  }, [open, user, initialMessage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (messageText: string) => {
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
      type: 'text',
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(messageText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse.text,
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
        suggestions: botResponse.suggestions,
        quickReplies: botResponse.quickReplies,
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
      
      // Gamification: Add points for using chatbot
      addPoints(5, 'Used AI chatbot');
      updateStats({ messagesSent: 1 });
    }, 1000 + Math.random() * 2000); // Random delay 1-3 seconds
  };

  const generateBotResponse = (userMessage: string): { text: string; suggestions?: string[]; quickReplies?: string[] } => {
    const message = userMessage.toLowerCase();
    
    // Help with selling
    if (message.includes('sell') || message.includes('listing') || message.includes('create')) {
      return {
        text: "I'd be happy to help you create a listing! Here's how:\n\n1. Click 'Create Listing' in the top menu\n2. Choose your category (cars, real estate, etc.)\n3. Add photos and detailed description\n4. Set your price and location\n5. Publish your listing\n\nWould you like me to guide you through any specific step?",
        suggestions: ['How to take good photos?', 'Pricing tips', 'Writing descriptions', 'Safety guidelines'],
      };
    }
    
    // Help with buying
    if (message.includes('buy') || message.includes('purchase') || message.includes('contact seller')) {
      return {
        text: "Great! Here's how to contact sellers and make purchases:\n\n1. Browse listings and use filters to find what you want\n2. Click on a listing to see details\n3. Use the 'Contact Seller' button to send a message\n4. Ask questions about the item\n5. Arrange to meet or inspect the item\n6. Complete the transaction safely\n\nAlways meet in public places and verify the item before paying!",
        suggestions: ['Safety tips', 'Payment methods', 'Inspection checklist', 'Negotiation tips'],
      };
    }
    
    // Fees and pricing
    if (message.includes('fee') || message.includes('cost') || message.includes('price')) {
      return {
        text: "Kerko is free to use for basic features! Here's our pricing:\n\n✅ Free: Browse, search, contact sellers\n✅ Free: Create up to 3 listings per month\n💎 Premium: Unlimited listings, featured placement, priority support\n\nPremium costs 9.99 EUR/month and includes:\n- Unlimited listings\n- Featured placement\n- Advanced analytics\n- Priority customer support\n\nWould you like to upgrade to Premium?",
        suggestions: ['Upgrade to Premium', 'Free features', 'Payment methods', 'Cancel subscription'],
      };
    }
    
    // Account verification
    if (message.includes('verify') || message.includes('verification') || message.includes('account')) {
      return {
        text: "Account verification helps build trust with other users! Here's how to verify:\n\n1. Go to your Profile settings\n2. Click 'Verify Account'\n3. Upload a photo ID (passport, driver's license)\n4. Take a selfie for identity confirmation\n5. Wait for approval (usually within 24 hours)\n\nVerified accounts get:\n- Trust badge on listings\n- Higher search ranking\n- Access to premium features\n- Better customer support",
        suggestions: ['Upload documents', 'Verification status', 'Trust badges', 'Privacy policy'],
      };
    }
    
    // Market trends
    if (message.includes('trend') || message.includes('market') || message.includes('analysis')) {
      return {
        text: "Here are the latest market trends on Kerko:\n\n📈 Hot Markets:\n- Belgrade: +15% activity this month\n- Zagreb: Real estate prices up 8%\n- Sarajevo: Car sales increased 25%\n\n🔥 Trending Categories:\n- Electric vehicles (+40%)\n- Remote work jobs (+60%)\n- Vacation rentals (+30%)\n\n💡 Tips:\n- List items on weekends for better visibility\n- Use high-quality photos for 3x more views\n- Price competitively using our Price Intelligence tool",
        suggestions: ['Price Intelligence', 'Market Heat Map', 'Listing tips', 'Success stories'],
      };
    }
    
    // Safety and security
    if (message.includes('safe') || message.includes('security') || message.includes('scam')) {
      return {
        text: "Safety is our top priority! Here are essential safety tips:\n\n🛡️ For Buyers:\n- Always meet in public places\n- Inspect items before paying\n- Use secure payment methods\n- Trust your instincts\n\n🛡️ For Sellers:\n- Verify buyer identity\n- Don't ship before payment\n- Keep records of transactions\n- Report suspicious behavior\n\n🚨 Red Flags:\n- Requests for personal information\n- Pressure to act quickly\n- Unusual payment methods\n- Meeting in private locations\n\nReport any suspicious activity immediately!",
        suggestions: ['Report user', 'Safety guidelines', 'Contact support', 'Emergency help'],
      };
    }
    
    // Default response
    return {
      text: "I understand you're looking for help. I can assist you with:\n\n• Creating and managing listings\n• Finding and contacting sellers\n• Account verification and settings\n• Market trends and pricing\n• Safety and security tips\n• Payment and fees\n• Technical support\n\nWhat would you like to know more about?",
      suggestions: ['Create listing', 'Find items', 'Account help', 'Market trends'],
      quickReplies: quickReplies,
    };
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  const handleSuggestion = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const handleFeedback = (messageId: string, feedback: 'positive' | 'negative') => {
    // In a real app, this would send feedback to the backend
    console.log(`Feedback for message ${messageId}: ${feedback}`);
    addPoints(2, 'Provided chatbot feedback');
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          height: isMobile ? '100vh' : '80vh',
          maxHeight: isMobile ? '100vh' : '80vh',
          borderRadius: isMobile ? 0 : 2,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <DialogTitle sx={{ 
        bgcolor: theme.palette.primary.main, 
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        py: 2,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ bgcolor: 'white', color: theme.palette.primary.main, mr: 2 }}>
            <BotIcon />
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              AI Assistant
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Online • Ready to help
            </Typography>
          </Box>
        </Box>
        <Box>
          <IconButton
            onClick={() => setIsMinimized(!isMinimized)}
            sx={{ color: 'white', mr: 1 }}
          >
            <MinimizeIcon />
          </IconButton>
          <IconButton onClick={onClose} sx={{ color: 'white' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ flexGrow: 1, p: 0, display: 'flex', flexDirection: 'column' }}>
        {!isMinimized && (
          <>
            {/* Messages */}
            <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
              {messages.map((message) => (
                <Box key={message.id} sx={{ mb: 2 }}>
                  <Box sx={{ 
                    display: 'flex', 
                    justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                    alignItems: 'flex-start',
                    gap: 1,
                  }}>
                    {message.sender === 'bot' && (
                      <Avatar sx={{ bgcolor: theme.palette.primary.main, width: 32, height: 32 }}>
                        <BotIcon fontSize="small" />
                      </Avatar>
                    )}
                    
                    <Paper
                      sx={{
                        p: 2,
                        maxWidth: '70%',
                        bgcolor: message.sender === 'user' 
                          ? theme.palette.primary.main 
                          : theme.palette.grey[100],
                        color: message.sender === 'user' 
                          ? 'white' 
                          : theme.palette.text.primary,
                        borderRadius: 2,
                        position: 'relative',
                      }}
                    >
                      <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
                        {message.text}
                      </Typography>
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          display: 'block', 
                          mt: 1, 
                          opacity: 0.7,
                          fontSize: '0.7rem',
                        }}
                      >
                        {formatTime(message.timestamp)}
                      </Typography>
                      
                      {/* Feedback buttons for bot messages */}
                      {message.sender === 'bot' && (
                        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                          <IconButton
                            size="small"
                            onClick={() => handleFeedback(message.id, 'positive')}
                            sx={{ color: 'success.main' }}
                          >
                            <ThumbUpIcon fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => handleFeedback(message.id, 'negative')}
                            sx={{ color: 'error.main' }}
                          >
                            <ThumbDownIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      )}
                    </Paper>
                    
                    {message.sender === 'user' && (
                      <Avatar sx={{ bgcolor: theme.palette.secondary.main, width: 32, height: 32 }}>
                        <PersonIcon fontSize="small" />
                      </Avatar>
                    )}
                  </Box>
                  
                  {/* Suggestions */}
                  {message.suggestions && message.suggestions.length > 0 && (
                    <Box sx={{ mt: 1, ml: 5 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                        Suggested actions:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {message.suggestions.map((suggestion, index) => (
                          <Chip
                            key={index}
                            label={suggestion}
                            size="small"
                            onClick={() => handleSuggestion(suggestion)}
                            sx={{ cursor: 'pointer' }}
                          />
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>
              ))}
              
              {/* Typing indicator */}
              {isTyping && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Avatar sx={{ bgcolor: theme.palette.primary.main, width: 32, height: 32 }}>
                    <BotIcon fontSize="small" />
                  </Avatar>
                  <Paper sx={{ p: 2, bgcolor: theme.palette.grey[100], borderRadius: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      AI is typing...
                    </Typography>
                  </Paper>
                </Box>
              )}
              
              <div ref={messagesEndRef} />
            </Box>

            {/* Quick replies */}
            {messages.length === 1 && (
              <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                  Quick replies:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {quickReplies.map((reply, index) => (
                    <Chip
                      key={index}
                      label={reply}
                      size="small"
                      variant="outlined"
                      onClick={() => handleQuickReply(reply)}
                      sx={{ cursor: 'pointer' }}
                    />
                  ))}
                </Box>
              </Box>
            )}

            {/* Input */}
            <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  ref={inputRef}
                  fullWidth
                  variant="outlined"
                  placeholder="Type your message..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  size="small"
                  multiline
                  maxRows={3}
                  disabled={isTyping}
                />
                <IconButton
                  onClick={() => handleSendMessage(inputValue)}
                  disabled={!inputValue.trim() || isTyping}
                  color="primary"
                  sx={{ alignSelf: 'flex-end' }}
                >
                  <SendIcon />
                </IconButton>
              </Box>
            </Box>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AIChatbot;


