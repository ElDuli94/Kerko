import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Tabs,
  Tab,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Map as MapIcon,
  TrendingUp as TrendingUpIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  Timeline as TimelineIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MarketHeatMap from '../components/MarketHeatMap';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`market-tabpanel-${index}`}
      aria-labelledby={`market-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const MarketHeatMapPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <>
      <Head>
        <title>Market Heat Map - Kerko</title>
        <meta name="description" content="Interactive market heat maps showing activity and price trends across the Balkans" />
      </Head>

      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Container maxWidth="xl">
            <Typography
              variant={isMobile ? 'h4' : 'h3'}
              component="h1"
              gutterBottom
              sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}
            >
              Market Heat Map
            </Typography>
            
            <Typography
              variant="h6"
              component="p"
              sx={{ mb: 4, textAlign: 'center', color: 'text.secondary', maxWidth: 800, mx: 'auto' }}
            >
              Discover market trends, price patterns, and activity hotspots across the Balkans. 
              Use our interactive heat maps to make informed decisions about buying and selling.
            </Typography>

            <Paper sx={{ mb: 4 }}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                variant={isMobile ? 'scrollable' : 'standard'}
                scrollButtons="auto"
                sx={{ borderBottom: 1, borderColor: 'divider' }}
              >
                <Tab
                  icon={<MapIcon />}
                  label="Interactive Map"
                  iconPosition="start"
                  sx={{ minHeight: 64 }}
                />
                <Tab
                  icon={<TrendingUpIcon />}
                  label="Price Trends"
                  iconPosition="start"
                  sx={{ minHeight: 64 }}
                />
                <Tab
                  icon={<BarChartIcon />}
                  label="Market Analysis"
                  iconPosition="start"
                  sx={{ minHeight: 64 }}
                />
                <Tab
                  icon={<PieChartIcon />}
                  label="Category Breakdown"
                  iconPosition="start"
                  sx={{ minHeight: 64 }}
                />
                <Tab
                  icon={<TimelineIcon />}
                  label="Historical Data"
                  iconPosition="start"
                  sx={{ minHeight: 64 }}
                />
              </Tabs>

              <TabPanel value={tabValue} index={0}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, lg: 8 }}>
                    <MarketHeatMap height={600} showFilters={true} />
                  </Grid>
                  <Grid size={{ xs: 12, lg: 4 }}>
                    <Card sx={{ height: '100%' }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Market Overview
                        </Typography>
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Total Active Listings
                          </Typography>
                          <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                            15,247
                          </Typography>
                        </Box>
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Average Price
                          </Typography>
                          <Typography variant="h4" color="success.main" sx={{ fontWeight: 'bold' }}>
                            12,450 EUR
                          </Typography>
                        </Box>
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Market Growth (30d)
                          </Typography>
                          <Typography variant="h4" color="warning.main" sx={{ fontWeight: 'bold' }}>
                            +8.2%
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Hot Spots
                          </Typography>
                          <Typography variant="body1">
                            Belgrade, Zagreb, Sarajevo
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value={tabValue} index={1}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Card sx={{ height: 400 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Price Trends by Category
                        </Typography>
                        <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Typography variant="h4" color="text.secondary">
                            📈 Price Chart
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Card sx={{ height: 400 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Regional Price Comparison
                        </Typography>
                        <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Typography variant="h4" color="text.secondary">
                            📊 Regional Chart
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value={tabValue} index={2}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Card sx={{ height: 300 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Market Activity
                        </Typography>
                        <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Typography variant="h4" color="text.secondary">
                            📊 Activity Chart
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Card sx={{ height: 300 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Listing Velocity
                        </Typography>
                        <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Typography variant="h4" color="text.secondary">
                            ⚡ Velocity Chart
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Card sx={{ height: 300 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Success Rate
                        </Typography>
                        <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Typography variant="h4" color="text.secondary">
                            🎯 Success Chart
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value={tabValue} index={3}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Card sx={{ height: 400 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Category Distribution
                        </Typography>
                        <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Typography variant="h4" color="text.secondary">
                            🥧 Pie Chart
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Card sx={{ height: 400 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Category Performance
                        </Typography>
                        <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Typography variant="h4" color="text.secondary">
                            📊 Performance Chart
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value={tabValue} index={4}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12 }}>
                    <Card sx={{ height: 500 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Historical Market Data
                        </Typography>
                        <Box sx={{ height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Typography variant="h4" color="text.secondary">
                            📈 Historical Chart
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </TabPanel>
            </Paper>

            {/* Market Insights Section */}
            <Paper sx={{ p: 4, mb: 4 }}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
                Key Market Insights
              </Typography>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h2" sx={{ mb: 2, color: 'primary.main' }}>
                      🏆
                    </Typography>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                      Top Performing Market
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      Belgrade leads with 25% growth in listings and 12% price increase this quarter.
                    </Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h2" sx={{ mb: 2, color: 'success.main' }}>
                      📈
                    </Typography>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                      Emerging Opportunity
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      Sarajevo shows 40% increase in real estate activity with competitive pricing.
                    </Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h2" sx={{ mb: 2, color: 'warning.main' }}>
                      ⚡
                    </Typography>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                      Fastest Growing
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      Tirana's job market expanded 35% with tech and finance leading the growth.
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>

            {/* How to Use Section */}
            <Paper sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
                How to Use Market Heat Maps
              </Typography>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    For Buyers
                  </Typography>
                  <ul>
                    <li>Identify markets with high activity and competitive pricing</li>
                    <li>Compare price trends across different regions</li>
                    <li>Find emerging markets with growth potential</li>
                    <li>Track seasonal patterns and timing opportunities</li>
                  </ul>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    For Sellers
                  </Typography>
                  <ul>
                    <li>Choose optimal locations for maximum visibility</li>
                    <li>Price competitively based on market data</li>
                    <li>Identify peak selling seasons and trends</li>
                    <li>Understand regional demand patterns</li>
                  </ul>
                </Grid>
              </Grid>
            </Paper>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default MarketHeatMapPage;


