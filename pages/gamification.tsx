import React from 'react';
import {
  Box,
  Container,
  Typography,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GamificationDashboard from '../components/GamificationDashboard';

const GamificationPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <>
      <Head>
        <title>My Progress - Kerko</title>
        <meta name="description" content="Track your progress, achievements, and level up on Kerko." />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="lg">
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h4"
                component="h1"
                sx={{ fontWeight: 'bold', mb: 2 }}
              >
                🎮 My Progress
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Track your achievements, level up, and compete with other users on Kerko.
              </Typography>
            </Box>

            <GamificationDashboard />
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default GamificationPage;


