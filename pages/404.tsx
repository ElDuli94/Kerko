import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  useTheme,
} from '@mui/material';
import {
  Home as HomeIcon,
  Search as SearchIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Custom404: React.FC = () => {
  const theme = useTheme();
  const router = useRouter();

  return (
    <>
      <Head>
        <title>Page Not Found - Kerko</title>
        <meta name="description" content="The page you're looking for doesn't exist." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            py: 8,
            bgcolor: 'grey.50',
          }}
        >
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center' }}>
              {/* 404 Illustration */}
              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '4rem', sm: '6rem', md: '8rem' },
                    fontWeight: 'bold',
                    color: theme.palette.primary.main,
                    lineHeight: 1,
                  }}
                >
                  404
                </Typography>
              </Box>

              {/* Error Message */}
              <Typography
                variant="h4"
                component="h1"
                gutterBottom
                sx={{ fontWeight: 'bold', mb: 2 }}
              >
                Oops! Page Not Found
              </Typography>
              
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}
              >
                The page you're looking for doesn't exist or has been moved. 
                Don't worry, let's get you back on track!
              </Typography>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<HomeIcon />}
                  onClick={() => router.push('/')}
                  sx={{ minWidth: 160 }}
                >
                  Go Home
                </Button>
                
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<SearchIcon />}
                  onClick={() => router.push('/marketplace')}
                  sx={{ minWidth: 160 }}
                >
                  Browse Listings
                </Button>
              </Box>

              {/* Helpful Links */}
              <Box sx={{ mt: 6 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Popular pages:
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Button
                    variant="text"
                    onClick={() => router.push('/cars')}
                    sx={{ textTransform: 'none' }}
                  >
                    🚗 Cars
                  </Button>
                  <Button
                    variant="text"
                    onClick={() => router.push('/real-estate')}
                    sx={{ textTransform: 'none' }}
                  >
                    🏠 Real Estate
                  </Button>
                  <Button
                    variant="text"
                    onClick={() => router.push('/jobs')}
                    sx={{ textTransform: 'none' }}
                  >
                    💼 Jobs
                  </Button>
                  <Button
                    variant="text"
                    onClick={() => router.push('/marketplace')}
                    sx={{ textTransform: 'none' }}
                  >
                    🏪 Marketplace
                  </Button>
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default Custom404;

