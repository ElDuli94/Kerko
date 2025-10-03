import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Public as PublicIcon,
  People as PeopleIcon,
  Security as SecurityIcon,
  Speed as SpeedIcon,
  Support as SupportIcon,
  Star as StarIcon,
  CheckCircle as CheckIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AboutPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const stats = [
    { label: 'Active Users', value: '89,234', icon: <PeopleIcon />, color: 'primary' },
    { label: 'Listings', value: '12,547', icon: <TrendingUpIcon />, color: 'success' },
    { label: 'Countries', value: '6', icon: <PublicIcon />, color: 'info' },
    { label: 'Categories', value: '24', icon: <StarIcon />, color: 'warning' },
  ];

  const values = [
    {
      title: 'Trust & Safety',
      description: 'We prioritize user safety with verified accounts, secure transactions, and 24/7 support.',
      icon: <SecurityIcon />,
      color: 'primary'
    },
    {
      title: 'Easy to Use',
      description: 'Our intuitive platform makes buying and selling simple for everyone, regardless of technical experience.',
      icon: <SpeedIcon />,
      color: 'success'
    },
    {
      title: 'Local Focus',
      description: 'We understand the Balkan market and provide localized features for each country we serve.',
      icon: <PublicIcon />,
      color: 'info'
    },
    {
      title: 'Community Driven',
      description: 'Built by the community, for the community. We listen to feedback and continuously improve.',
      icon: <PeopleIcon />,
      color: 'warning'
    }
  ];

  const features = [
    'Free basic listings',
    'Advanced search and filtering',
    'Mobile-optimized design',
    'Real-time messaging',
    'Secure payment options',
    '24/7 customer support',
    'Multi-language support',
    'Promotion packages',
    'Saved searches',
    'Favorites system'
  ];

  const team = [
    {
      name: 'Ana Kovačević',
      role: 'CEO & Founder',
      location: 'Belgrade, Serbia',
      avatar: 'A'
    },
    {
      name: 'Dženan Hadžić',
      role: 'CTO',
      location: 'Sarajevo, Bosnia',
      avatar: 'D'
    },
    {
      name: 'Petar Stojanovski',
      role: 'Head of Product',
      location: 'Skopje, Macedonia',
      avatar: 'P'
    },
    {
      name: 'Elena Popescu',
      role: 'Head of Marketing',
      location: 'Tirana, Albania',
      avatar: 'E'
    }
  ];

  return (
    <>
      <Head>
        <title>About Kerko - The Balkans' Leading Marketplace</title>
        <meta name="description" content="Learn about Kerko, the leading marketplace platform for the Balkan region." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1 }}>
          {/* Hero Section */}
          <Box sx={{ 
            bgcolor: 'primary.main', 
            color: 'white', 
            py: 8,
            textAlign: 'center'
          }}>
            <Container maxWidth="lg">
              <Typography variant={isMobile ? 'h3' : 'h2'} component="h1" sx={{ fontWeight: 'bold', mb: 3 }}>
                About Kerko
              </Typography>
              <Typography variant={isMobile ? 'h6' : 'h5'} sx={{ maxWidth: 800, mx: 'auto', opacity: 0.9 }}>
                The Balkans' leading marketplace platform, connecting buyers and sellers across 
                Serbia, Croatia, Albania, Bosnia, Kosovo, and Macedonia.
              </Typography>
            </Container>
          </Box>

          <Container maxWidth="lg" sx={{ py: 6 }}>
            {/* Mission */}
            <Box sx={{ mb: 8, textAlign: 'center' }}>
              <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 3 }}>
                Our Mission
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', mb: 4 }}>
                To create a trusted, user-friendly marketplace that brings together communities 
                across the Balkan region, making it easy for people to buy, sell, and find 
                everything they need.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
                Founded in 2024, Kerko has quickly become the go-to platform for millions of users 
                looking to buy and sell everything from cars and real estate to jobs and services.
              </Typography>
            </Box>

            {/* Stats */}
            <Grid container spacing={3} sx={{ mb: 8 }}>
              {stats.map((stat, index) => (
                <Grid size={{ xs: 6, sm: 3 }} key={index}>
                  <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                    <Box sx={{ color: `${stat.color}.main`, mb: 2 }}>
                      {stat.icon}
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            {/* Values */}
            <Box sx={{ mb: 8 }}>
              <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}>
                Our Values
              </Typography>
              <Grid container spacing={4}>
                {values.map((value, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                    <Card sx={{ height: '100%', textAlign: 'center' }}>
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ color: `${value.color}.main`, mb: 2 }}>
                          {value.icon}
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                          {value.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {value.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* Features */}
            <Box sx={{ mb: 8 }}>
              <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}>
                What Makes Us Different
              </Typography>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Paper sx={{ p: 4, height: '100%' }}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                      Platform Features
                    </Typography>
                    <List>
                      {features.map((feature, index) => (
                        <ListItem key={index} sx={{ px: 0 }}>
                          <ListItemIcon>
                            <CheckIcon color="success" />
                          </ListItemIcon>
                          <ListItemText primary={feature} />
                        </ListItem>
                      ))}
                    </List>
                  </Paper>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Paper sx={{ p: 4, height: '100%' }}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                      Why Choose Kerko?
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                      We understand the unique needs of the Balkan market and have built our platform 
                      specifically for this region. Our local expertise, combined with modern technology, 
                      creates the best marketplace experience for our users.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      <Chip label="Local Expertise" color="primary" />
                      <Chip label="Multi-language" color="secondary" />
                      <Chip label="Mobile First" color="success" />
                      <Chip label="Secure" color="warning" />
                      <Chip label="Free to Use" color="info" />
                    </Box>
                  </Paper>
                </Grid>
              </Grid>
            </Box>

            {/* Team */}
            <Box sx={{ mb: 8 }}>
              <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}>
                Our Team
              </Typography>
              <Grid container spacing={3}>
                {team.map((member, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                    <Card sx={{ textAlign: 'center' }}>
                      <CardContent sx={{ p: 3 }}>
                        <Avatar sx={{ 
                          width: 80, 
                          height: 80, 
                          mx: 'auto', 
                          mb: 2, 
                          bgcolor: 'primary.main',
                          fontSize: '2rem'
                        }}>
                          {member.avatar}
                        </Avatar>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                          {member.name}
                        </Typography>
                        <Typography variant="body2" color="primary" sx={{ mb: 1 }}>
                          {member.role}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {member.location}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* Contact */}
            <Paper sx={{ p: 4, bgcolor: 'grey.50', textAlign: 'center' }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
                Get in Touch
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Have questions or feedback? We'd love to hear from you!
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Chip 
                  icon={<SupportIcon />} 
                  label="support@kerko.com" 
                  color="primary" 
                  clickable 
                />
                <Chip 
                  icon={<PublicIcon />} 
                  label="www.kerko.com" 
                  color="secondary" 
                  clickable 
                />
              </Box>
            </Paper>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default AboutPage;

