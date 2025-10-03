import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Switch,
  FormControlLabel,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  Settings as SettingsIcon,
  Visibility as VisibilityIcon,
  Speed as SpeedIcon,
  People as PeopleIcon,
  AttachMoney as MoneyIcon,
  Category as CategoryIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MarketAnalytics from '../components/MarketAnalytics';

const AnalyticsPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [realTimeMode, setRealTimeMode] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30000);

  const handleRealTimeToggle = () => {
    setRealTimeMode(!realTimeMode);
  };

  const handleExportData = () => {
    // Simulate data export
    const data = {
      timestamp: new Date().toISOString(),
      mode: realTimeMode ? 'real-time' : 'static',
      refreshInterval: refreshInterval,
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kerko-analytics-data.json';
    a.click();
  };

  const handleShareDashboard = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Kerko Market Analytics',
        text: 'Check out the latest market analytics on Kerko',
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Dashboard URL copied to clipboard!');
    }
  };

  return (
    <>
      <Head>
        <title>Market Analytics Dashboard - Kerko</title>
        <meta name="description" content="Real-time market analytics and insights for Kerko marketplace" />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="xl">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Box>
                <Typography
                  variant={isMobile ? 'h4' : 'h3'}
                  component="h1"
                  gutterBottom
                  sx={{ fontWeight: 'bold' }}
                >
                  Market Analytics Dashboard
                </Typography>
                <Typography
                  variant="h6"
                  component="p"
                  sx={{ color: 'text.secondary', maxWidth: 600 }}
                >
                  Real-time insights into market trends, user behavior, and platform performance
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={realTimeMode}
                      onChange={handleRealTimeToggle}
                      color="primary"
                    />
                  }
                  label="Real-time Mode"
                />
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={handleExportData}
                  size="small"
                >
                  Export
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<ShareIcon />}
                  onClick={handleShareDashboard}
                  size="small"
                >
                  Share
                </Button>
              </Box>
            </Box>

            {/* Key Metrics Overview */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <VisibilityIcon sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                      <Box>
                        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                          125K+
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Daily Views
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" color="success.main" sx={{ fontWeight: 'bold' }}>
                      +12.5% from last week
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <PeopleIcon sx={{ fontSize: 32, color: 'secondary.main', mr: 2 }} />
                      <Box>
                        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                          2.8K+
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Active Users
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" color="success.main" sx={{ fontWeight: 'bold' }}>
                      +8.3% from last week
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <MoneyIcon sx={{ fontSize: 32, color: 'success.main', mr: 2 }} />
                      <Box>
                        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                          €12.5K
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Avg. Price
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" color="success.main" sx={{ fontWeight: 'bold' }}>
                      +5.2% from last week
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <SpeedIcon sx={{ fontSize: 32, color: 'warning.main', mr: 2 }} />
                      <Box>
                        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                          1.2s
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Load Time
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" color="success.main" sx={{ fontWeight: 'bold' }}>
                      -15% from last week
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Main Analytics Dashboard */}
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, lg: 8 }}>
                <MarketAnalytics realTime={realTimeMode} refreshInterval={refreshInterval} />
              </Grid>
              
              <Grid size={{ xs: 12, lg: 4 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                      Quick Insights
                    </Typography>
                    
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                        🚀 Top Performing Category
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Electric vehicles showing 45% growth this month
                      </Typography>
                    </Box>
                    
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                        📍 Hot Market
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Belgrade leading with 25% increase in listings
                      </Typography>
                    </Box>
                    
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                        ⏰ Peak Activity
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Most activity between 10:00-12:00 and 19:00-21:00
                      </Typography>
                    </Box>
                    
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                        📱 Mobile Usage
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        68% of users access via mobile devices
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                        🎯 Conversion Rate
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Current rate: 3.2% (above industry average)
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Additional Analytics Cards */}
            <Grid container spacing={3} sx={{ mt: 3 }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                      Market Trends
                    </Typography>
                    <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Typography variant="h4" color="text.secondary">
                        📈 Trend Chart
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid size={{ xs: 12, md: 6 }}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                      User Behavior
                    </Typography>
                    <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Typography variant="h4" color="text.secondary">
                        👥 Behavior Chart
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Performance Metrics */}
            <Card sx={{ mt: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Performance Metrics
                </Typography>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" color="success.main" sx={{ fontWeight: 'bold' }}>
                        99.9%
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Uptime
                      </Typography>
                    </Box>
                  </Grid>
                  
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" color="primary.main" sx={{ fontWeight: 'bold' }}>
                        0.8s
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        API Response
                      </Typography>
                    </Box>
                  </Grid>
                  
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" color="warning.main" sx={{ fontWeight: 'bold' }}>
                        4.6/5
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        User Rating
                      </Typography>
                    </Box>
                  </Grid>
                  
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" color="info.main" sx={{ fontWeight: 'bold' }}>
                        68%
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Mobile Traffic
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default AnalyticsPage;


