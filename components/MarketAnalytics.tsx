import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
  Tabs,
  Tab,
  Chip,
  IconButton,
  Tooltip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Refresh as RefreshIcon,
  Visibility as VisibilityIcon,
  Favorite as FavoriteIcon,
  ShoppingCart as ShoppingIcon,
  AttachMoney as MoneyIcon,
  LocationOn as LocationIcon,
  Category as CategoryIcon,
  Schedule as ScheduleIcon,
  Star as StarIcon,
  People as PeopleIcon,
  Speed as SpeedIcon,
} from '@mui/icons-material';
import { useGamification } from '../contexts/GamificationContext';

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
      id={`analytics-tabpanel-${index}`}
      aria-labelledby={`analytics-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

interface MarketAnalyticsProps {
  realTime?: boolean;
  refreshInterval?: number;
}

const MarketAnalytics: React.FC<MarketAnalyticsProps> = ({
  realTime = true,
  refreshInterval = 30000, // 30 seconds
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { addPoints, updateStats } = useGamification();
  
  const [tabValue, setTabValue] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [marketData, setMarketData] = useState<any>(null);

  // Mock market data
  const generateMarketData = () => {
    return {
      overview: {
        totalListings: 15420 + Math.floor(Math.random() * 100),
        activeUsers: 2840 + Math.floor(Math.random() * 50),
        totalViews: 125000 + Math.floor(Math.random() * 1000),
        conversionRate: 3.2 + Math.random() * 0.5,
        averagePrice: 12500 + Math.floor(Math.random() * 1000),
        growthRate: 8.5 + Math.random() * 2,
      },
      categories: [
        { name: 'Cars', listings: 4200, views: 45000, growth: 12.5, trend: 'up' },
        { name: 'Real Estate', listings: 3800, views: 38000, growth: 8.2, trend: 'up' },
        { name: 'Jobs', listings: 2100, views: 25000, growth: 15.3, trend: 'up' },
        { name: 'Marketplace', listings: 3200, views: 32000, growth: 5.8, trend: 'up' },
        { name: 'Motorcycles', listings: 800, views: 12000, growth: 18.7, trend: 'up' },
        { name: 'Boats', listings: 320, views: 8000, growth: 22.1, trend: 'up' },
      ],
      locations: [
        { name: 'Belgrade', listings: 4200, growth: 15.2, trend: 'up' },
        { name: 'Zagreb', listings: 3800, growth: 12.8, trend: 'up' },
        { name: 'Sarajevo', listings: 2100, growth: 18.5, trend: 'up' },
        { name: 'Tirana', listings: 1800, growth: 25.3, trend: 'up' },
        { name: 'Skopje', listings: 1500, growth: 8.7, trend: 'up' },
        { name: 'Pristina', listings: 1200, growth: 20.1, trend: 'up' },
      ],
      trends: [
        { name: 'Electric Vehicles', growth: 45.2, trend: 'up', category: 'Cars' },
        { name: 'Remote Work', growth: 38.7, trend: 'up', category: 'Jobs' },
        { name: 'Luxury Real Estate', growth: 22.1, trend: 'up', category: 'Real Estate' },
        { name: 'Vintage Items', growth: 18.5, trend: 'up', category: 'Marketplace' },
        { name: 'Adventure Sports', growth: 15.3, trend: 'up', category: 'Motorcycles' },
      ],
      performance: {
        pageLoadTime: 1.2 + Math.random() * 0.3,
        searchResponseTime: 0.8 + Math.random() * 0.2,
        userSatisfaction: 4.6 + Math.random() * 0.2,
        mobileTraffic: 68.5 + Math.random() * 5,
        peakHours: ['10:00-12:00', '14:00-16:00', '19:00-21:00'],
      },
    };
  };

  useEffect(() => {
    const loadData = () => {
      setIsLoading(true);
      setTimeout(() => {
        setMarketData(generateMarketData());
        setLastUpdated(new Date());
        setIsLoading(false);
        addPoints(2, 'Viewed market analytics');
        updateStats({ searchesPerformed: 1 });
      }, 1000);
    };

    loadData();

    if (realTime) {
      const interval = setInterval(loadData, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [realTime, refreshInterval, addPoints, updateStats]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setMarketData(generateMarketData());
      setLastUpdated(new Date());
      setIsLoading(false);
      addPoints(5, 'Refreshed market analytics');
    }, 1000);
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <TrendingUpIcon color="success" fontSize="small" />
    ) : (
      <TrendingDownIcon color="error" fontSize="small" />
    );
  };

  const getTrendColor = (trend: string) => {
    return trend === 'up' ? 'success' : 'error';
  };

  if (!marketData) {
    return (
      <Card sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h6" gutterBottom>
          Loading Market Analytics...
        </Typography>
        <LinearProgress />
      </Card>
    );
  }

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 0 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
            <TrendingUpIcon sx={{ mr: 1 }} />
            Market Analytics
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip
              label={realTime ? 'Live' : 'Static'}
              color={realTime ? 'success' : 'default'}
              size="small"
            />
            <Tooltip title="Refresh data">
              <IconButton onClick={handleRefresh} size="small" disabled={isLoading}>
                <RefreshIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant={isMobile ? 'scrollable' : 'standard'}
          scrollButtons="auto"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Overview" />
          <Tab label="Categories" />
          <Tab label="Locations" />
          <Tab label="Trends" />
          <Tab label="Performance" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                  {marketData.overview.totalListings.toLocaleString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Listings
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                  {getTrendIcon('up')}
                  <Typography variant="caption" color="success.main" sx={{ ml: 0.5 }}>
                    +{marketData.overview.growthRate.toFixed(1)}%
                  </Typography>
                </Box>
              </Paper>
            </Grid>
            
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" color="secondary.main" sx={{ fontWeight: 'bold' }}>
                  {marketData.overview.activeUsers.toLocaleString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Active Users
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                  <PeopleIcon color="action" fontSize="small" />
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
                    Online now
                  </Typography>
                </Box>
              </Paper>
            </Grid>
            
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" color="success.main" sx={{ fontWeight: 'bold' }}>
                  {marketData.overview.totalViews.toLocaleString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Views
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                  <VisibilityIcon color="action" fontSize="small" />
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
                    Today
                  </Typography>
                </Box>
              </Paper>
            </Grid>
            
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" color="warning.main" sx={{ fontWeight: 'bold' }}>
                  {marketData.overview.conversionRate.toFixed(1)}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Conversion Rate
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                  <ShoppingIcon color="action" fontSize="small" />
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
                    This month
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <List>
            {marketData.categories.map((category: any, index: number) => (
              <React.Fragment key={category.name}>
                <ListItem>
                  <ListItemIcon>
                    <CategoryIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary={category.name}
                    secondary={`${category.listings.toLocaleString()} listings • ${category.views.toLocaleString()} views`}
                  />
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={`+${category.growth.toFixed(1)}%`}
                      color={getTrendColor(category.trend) as any}
                      size="small"
                      icon={getTrendIcon(category.trend)}
                    />
                  </Box>
                </ListItem>
                {index < marketData.categories.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <List>
            {marketData.locations.map((location: any, index: number) => (
              <React.Fragment key={location.name}>
                <ListItem>
                  <ListItemIcon>
                    <LocationIcon color="secondary" />
                  </ListItemIcon>
                  <ListItemText
                    primary={location.name}
                    secondary={`${location.listings.toLocaleString()} listings`}
                  />
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={`+${location.growth.toFixed(1)}%`}
                      color={getTrendColor(location.trend) as any}
                      size="small"
                      icon={getTrendIcon(location.trend)}
                    />
                  </Box>
                </ListItem>
                {index < marketData.locations.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </TabPanel>

        <TabPanel value={tabValue} index={3}>
          <List>
            {marketData.trends.map((trend: any, index: number) => (
              <React.Fragment key={trend.name}>
                <ListItem>
                  <ListItemIcon>
                    <StarIcon color="warning" />
                  </ListItemIcon>
                  <ListItemText
                    primary={trend.name}
                    secondary={`${trend.category} • Trending`}
                  />
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={`+${trend.growth.toFixed(1)}%`}
                      color={getTrendColor(trend.trend) as any}
                      size="small"
                      icon={getTrendIcon(trend.trend)}
                    />
                  </Box>
                </ListItem>
                {index < marketData.trends.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </TabPanel>

        <TabPanel value={tabValue} index={4}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Performance Metrics
                </Typography>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Page Load Time
                  </Typography>
                  <Typography variant="h6" color="success.main" sx={{ fontWeight: 'bold' }}>
                    {marketData.performance.pageLoadTime.toFixed(1)}s
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Search Response Time
                  </Typography>
                  <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                    {marketData.performance.searchResponseTime.toFixed(1)}s
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    User Satisfaction
                  </Typography>
                  <Typography variant="h6" color="warning.main" sx={{ fontWeight: 'bold' }}>
                    {marketData.performance.userSatisfaction.toFixed(1)}/5.0
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Mobile Traffic
                  </Typography>
                  <Typography variant="h6" color="info.main" sx={{ fontWeight: 'bold' }}>
                    {marketData.performance.mobileTraffic.toFixed(1)}%
                  </Typography>
                </Box>
              </Paper>
            </Grid>
            
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Peak Hours
                </Typography>
                <List dense>
                  {marketData.performance.peakHours.map((hour: string, index: number) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <ScheduleIcon color="action" />
                      </ListItemIcon>
                      <ListItemText primary={hour} />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            </Grid>
          </Grid>
        </TabPanel>

        <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider', bgcolor: 'grey.50' }}>
          <Typography variant="caption" color="text.secondary">
            Last updated: {lastUpdated.toLocaleTimeString()} • 
            {realTime ? ' Auto-refresh every 30s' : ' Manual refresh'}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default MarketAnalytics;


