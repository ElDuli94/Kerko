import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Search as SearchIcon,
  Help as HelpIcon,
  ContactSupport as ContactIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Chat as ChatIcon,
  Article as ArticleIcon,
  Security as SecurityIcon,
  Payment as PaymentIcon,
  LocalShipping as ShippingIcon,
  ShoppingCart as ShoppingIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const HelpPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSection, setExpandedSection] = useState<string | false>(false);

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedSection(isExpanded ? panel : false);
  };

  const faqSections = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: <HelpIcon />,
      questions: [
        {
          question: 'How do I create an account?',
          answer: 'Click the "Sign Up" button in the top right corner, fill in your details, and verify your email address. It only takes a few minutes!'
        },
        {
          question: 'How do I post my first listing?',
          answer: 'After logging in, click "Create Listing" or go to your profile and select "My Listings" > "Create New". Fill in all the required information and upload photos.'
        },
        {
          question: 'What information do I need to provide?',
          answer: 'You need to provide a title, description, category, price, location, and at least one photo. Additional details help attract more buyers.'
        },
        {
          question: 'How do I search for items?',
          answer: 'Use the search bar at the top of the page. You can search by keywords, category, location, or price range. Use filters to narrow down results.'
        }
      ]
    },
    {
      id: 'selling',
      title: 'Selling on Kerko',
      icon: <ArticleIcon />,
      questions: [
        {
          question: 'How much does it cost to list items?',
          answer: 'Basic listings are free! We only charge for optional promotions to boost visibility. You can always upgrade to featured listings for better visibility.'
        },
        {
          question: 'How do I promote my listing?',
          answer: 'Go to your listing and click "Promote" or visit our Promotions page. Choose from Featured, Boost, or Premium packages to increase visibility.'
        },
        {
          question: 'How do I edit or delete my listing?',
          answer: 'Go to "My Listings" in your profile, find the listing you want to modify, and click "Edit" or "Delete". Changes are saved immediately.'
        },
        {
          question: 'What if my item doesn\'t sell?',
          answer: 'Try promoting your listing, improving photos, or adjusting the price. You can also renew your listing for free after 30 days.'
        }
      ]
    },
    {
      id: 'buying',
      title: 'Buying on Kerko',
      icon: <ShoppingIcon />,
      questions: [
        {
          question: 'How do I contact a seller?',
          answer: 'Click on any listing to view details, then click "Contact Seller" to send a message. You can also use the phone number if provided.'
        },
        {
          question: 'Is it safe to buy on Kerko?',
          answer: 'Yes! We verify all users and listings. Always meet in public places, inspect items before paying, and use secure payment methods.'
        },
        {
          question: 'How do I save listings I like?',
          answer: 'Click the heart icon on any listing to add it to your favorites. You can view all saved items in your "Favorites" section.'
        },
        {
          question: 'Can I negotiate the price?',
          answer: 'Yes! Contact the seller directly to discuss price. Many sellers are open to reasonable offers, especially for quick sales.'
        }
      ]
    },
    {
      id: 'safety',
      title: 'Safety & Security',
      icon: <SecurityIcon />,
      questions: [
        {
          question: 'How do I stay safe when meeting sellers?',
          answer: 'Always meet in public places during daylight hours, bring a friend if possible, and trust your instincts. Never meet at private addresses for high-value items.'
        },
        {
          question: 'What should I do if I encounter a scam?',
          answer: 'Report it immediately using the "Report" button on the listing or contact our support team. We take scams seriously and will investigate promptly.'
        },
        {
          question: 'How do I verify a seller is legitimate?',
          answer: 'Check their profile, read reviews, look for verified badges, and ask for additional photos or information before meeting.'
        },
        {
          question: 'What payment methods are safe?',
          answer: 'Cash is safest for in-person transactions. For online payments, use secure methods like PayPal or bank transfers. Avoid wire transfers or gift cards.'
        }
      ]
    },
    {
      id: 'account',
      title: 'Account & Profile',
      icon: <PersonIcon />,
      questions: [
        {
          question: 'How do I update my profile information?',
          answer: 'Go to your profile page and click "Edit Profile". You can update your name, email, phone number, and profile picture.'
        },
        {
          question: 'How do I change my password?',
          answer: 'In your profile settings, click "Security" and then "Change Password". You\'ll need to enter your current password first.'
        },
        {
          question: 'Can I have multiple accounts?',
          answer: 'No, each person should have only one account. Multiple accounts may be suspended. Contact support if you need to merge accounts.'
        },
        {
          question: 'How do I delete my account?',
          answer: 'Go to Account Settings > Delete Account. This will permanently remove your account and all associated data.'
        }
      ]
    }
  ];

  const contactMethods = [
    {
      title: 'Email Support',
      description: 'Get help via email within 24 hours',
      icon: <EmailIcon />,
      action: 'support@kerko.com',
      color: 'primary'
    },
    {
      title: 'Phone Support',
      description: 'Call us for immediate assistance',
      icon: <PhoneIcon />,
      action: '+1 (555) 123-4567',
      color: 'secondary'
    },
    {
      title: 'Live Chat',
      description: 'Chat with our support team',
      icon: <ChatIcon />,
      action: 'Start Chat',
      color: 'success'
    }
  ];

  const filteredSections = faqSections.map(section => ({
    ...section,
    questions: section.questions.filter(q => 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.questions.length > 0);

  return (
    <>
      <Head>
        <title>Help & Support - Kerko</title>
        <meta name="description" content="Get help and support for using Kerko marketplace." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ mb: 6, textAlign: 'center' }}>
              <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
                Help & Support
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
                Find answers to common questions or get in touch with our support team
              </Typography>
              
              {/* Search */}
              <TextField
                fullWidth
                placeholder="Search help articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ maxWidth: 500, mx: 'auto' }}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />
                }}
              />
            </Box>

            {/* Quick Help Categories */}
            <Grid container spacing={3} sx={{ mb: 6 }}>
              {contactMethods.map((method, index) => (
                <Grid size={{ xs: 12, sm: 4 }} key={index}>
                  <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                    <Box sx={{ color: `${method.color}.main`, mb: 2 }}>
                      {method.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                      {method.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {method.description}
                    </Typography>
                    <Button
                      variant="outlined"
                      color={method.color as any}
                      fullWidth
                    >
                      {method.action}
                    </Button>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            {/* FAQ Sections */}
            {searchQuery ? (
              <Box sx={{ mb: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                  Search Results for "{searchQuery}"
                </Typography>
                {filteredSections.length > 0 ? (
                  filteredSections.map((section) => (
                    <Box key={section.id} sx={{ mb: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, display: 'flex', alignItems: 'center' }}>
                        {section.icon}
                        <Box component="span" sx={{ ml: 1 }}>
                          {section.title}
                        </Box>
                      </Typography>
                      {section.questions.map((faq, index) => (
                        <Accordion key={index} sx={{ mb: 1 }}>
                          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                              {faq.question}
                            </Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Typography variant="body2" color="text.secondary">
                              {faq.answer}
                            </Typography>
                          </AccordionDetails>
                        </Accordion>
                      ))}
                    </Box>
                  ))
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                      No results found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Try different keywords or browse our categories below
                    </Typography>
                  </Box>
                )}
              </Box>
            ) : (
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 4 }}>
                  Frequently Asked Questions
                </Typography>
                
                {faqSections.map((section) => (
                  <Box key={section.id} sx={{ mb: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, display: 'flex', alignItems: 'center' }}>
                      {section.icon}
                      <Box component="span" sx={{ ml: 1 }}>
                        {section.title}
                      </Box>
                    </Typography>
                    
                    {section.questions.map((faq, index) => (
                      <Accordion 
                        key={index} 
                        expanded={expandedSection === `${section.id}-${index}`}
                        onChange={handleChange(`${section.id}-${index}`)}
                        sx={{ mb: 1 }}
                      >
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                            {faq.question}
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography variant="body2" color="text.secondary">
                            {faq.answer}
                          </Typography>
                        </AccordionDetails>
                      </Accordion>
                    ))}
                  </Box>
                ))}
              </Box>
            )}

            {/* Still Need Help? */}
            <Paper sx={{ p: 4, mt: 6, bgcolor: 'primary.main', color: 'white' }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
                  Still need help?
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
                  Our support team is here to help you with any questions or issues
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Button variant="contained" color="inherit" startIcon={<EmailIcon />}>
                    Email Support
                  </Button>
                  <Button variant="outlined" color="inherit" startIcon={<PhoneIcon />}>
                    Call Us
                  </Button>
                  <Button variant="outlined" color="inherit" startIcon={<ChatIcon />}>
                    Live Chat
                  </Button>
                </Box>
              </Box>
            </Paper>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default HelpPage;
