import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  Button,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  IconButton,
  Switch,
  FormControlLabel,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Psychology as PsychologyIcon,
  Settings as SettingsIcon,
  History as HistoryIcon,
  Favorite as FavoriteIcon,
  Visibility as VisibilityIcon,
  Search as SearchIcon,
  LocationOn as LocationIcon,
  AttachMoney as MoneyIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Star as StarIcon,
  TrendingUp as TrendingUpIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PersonalizationEngine from '../components/PersonalizationEngine';
import { usePersonalization } from '../contexts/PersonalizationContext';
import { useUser } from '../contexts/UserContext';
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
      id={`personalization-tabpanel-${index}`}
      aria-labelledby={`personalization-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const PersonalizationPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated } = useUser();
  const { addPoints, updateStats } = useGamification();
  const {
    preferences,
    behavior,
    recommendations,
    personalizedContent,
    isPersonalized,
    addPreference,
    updatePreference,
    removePreference,
    trackBehavior,
    generateRecommendations,
    clearPersonalization,
  } = usePersonalization();

  const [tabValue, setTabValue] = useState(0);
  const [privacySettings, setPrivacySettings] = useState({
    trackBehavior: true,
    personalizedAds: true,
    dataSharing: false,
    analytics: true,
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handlePrivacySettingChange = (setting: string) => {
    setPrivacySettings(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev],
    }));
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all personalization data? This action cannot be undone.')) {
      clearPersonalization();
      addPoints(5, 'Cleared personalization data');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'view':
        return <VisibilityIcon color="primary" />;
      case 'favorite':
        return <FavoriteIcon color="error" />;
      case 'contact':
        return <SearchIcon color="info" />;
      case 'search':
        return <SearchIcon color="secondary" />;
      case 'purchase':
        return <MoneyIcon color="success" />;
      case 'share':
        return <StarIcon color="warning" />;
      default:
        return <VisibilityIcon color="action" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'view':
        return 'primary';
      case 'favorite':
        return 'error';
      case 'contact':
        return 'info';
      case 'search':
        return 'secondary';
      case 'purchase':
        return 'success';
      case 'share':
        return 'warning';
      default:
        return 'default';
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        <Navbar />
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Container maxWidth="md" sx={{ py: 8, textAlign: 'center', flexGrow: 1 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Personalization Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Sign in to access your personalized experience and AI-powered recommendations.
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => window.location.href = '/login'}
              startIcon={<PsychologyIcon />}
            >
              Sign In to Continue
            </Button>
          </Container>
          <Footer />
        </Box>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Personalization Dashboard - Kerko</title>
        <meta name="description" content="Manage your personalized experience and AI recommendations on Kerko" />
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
              Personalization Dashboard
            </Typography>
            
            <Typography
              variant="h6"
              component="p"
              sx={{ mb: 4, textAlign: 'center', color: 'text.secondary', maxWidth: 800, mx: 'auto' }}
            >
              Your AI-powered personalization engine learns from your behavior to provide 
              tailored recommendations and improve your Kerko experience.
            </Typography>

            <Card sx={{ mb: 4 }}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                variant={isMobile ? 'scrollable' : 'standard'}
                scrollButtons="auto"
                sx={{ borderBottom: 1, borderColor: 'divider' }}
              >
                <Tab
                  icon={<PsychologyIcon />}
                  label="AI Engine"
                  iconPosition="start"
                  sx={{ minHeight: 64 }}
                />
                <Tab
                  icon={<HistoryIcon />}
                  label="Behavior History"
                  iconPosition="start"
                  sx={{ minHeight: 64 }}
                />
                <Tab
                  icon={<FavoriteIcon />}
                  label="Preferences"
                  iconPosition="start"
                  sx={{ minHeight: 64 }}
                />
                <Tab
                  icon={<SettingsIcon />}
                  label="Privacy Settings"
                  iconPosition="start"
                  sx={{ minHeight: 64 }}
                />
              </Tabs>

              <TabPanel value={tabValue} index={0}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, lg: 8 }}>
                    <PersonalizationEngine />
                  </Grid>
                  <Grid size={{ xs: 12, lg: 4 }}>
                    <Card sx={{ height: '100%' }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Personalization Stats
                        </Typography>
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Total Interactions
                          </Typography>
                          <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                            {behavior.length}
                          </Typography>
                        </Box>
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Saved Preferences
                          </Typography>
                          <Typography variant="h4" color="success.main" sx={{ fontWeight: 'bold' }}>
                            {preferences.length}
                          </Typography>
                        </Box>
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Personalization Level
                          </Typography>
                          <Typography variant="h4" color="warning.main" sx={{ fontWeight: 'bold' }}>
                            {isPersonalized ? 'Active' : 'Learning'}
                          </Typography>
                        </Box>
                        <Button
                          variant="outlined"
                          fullWidth
                          onClick={generateRecommendations}
                          startIcon={<RefreshIcon />}
                        >
                          Refresh Analysis
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value={tabValue} index={1}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Recent Activity
                        </Typography>
                        <List>
                          {behavior.slice(-10).reverse().map((item, index) => (
                            <React.Fragment key={item.id}>
                              <ListItem>
                                <ListItemIcon>
                                  {getActionIcon(item.action)}
                                </ListItemIcon>
                                <ListItemText
                                  primary={`${item.action.charAt(0).toUpperCase() + item.action.slice(1)}${item.category ? ` in ${item.category}` : ''}`}
                                  secondary={`${item.location ? `${item.location} • ` : ''}${formatDate(item.timestamp)}`}
                                />
                                <Chip
                                  label={item.action}
                                  size="small"
                                  color={getActionColor(item.action) as any}
                                  variant="outlined"
                                />
                              </ListItem>
                              {index < Math.min(behavior.length, 10) - 1 && <Divider />}
                            </React.Fragment>
                          ))}
                        </List>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Activity Summary
                        </Typography>
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Most Viewed Category
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                            {behavior
                              .filter(b => b.action === 'view' && b.category)
                              .reduce((acc, b) => {
                                acc[b.category!] = (acc[b.category!] || 0) + 1;
                                return acc;
                              }, {} as Record<string, number>)
                              ? Object.entries(
                                  behavior
                                    .filter(b => b.action === 'view' && b.category)
                                    .reduce((acc, b) => {
                                      acc[b.category!] = (acc[b.category!] || 0) + 1;
                                      return acc;
                                    }, {} as Record<string, number>)
                                ).sort(([,a], [,b]) => b - a)[0]?.[0] || 'None'
                              : 'None'}
                          </Typography>
                        </Box>
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Favorite Actions
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                            {behavior
                              .filter(b => b.action === 'favorite').length} favorites
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Search Queries
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                            {behavior.filter(b => b.action === 'search').length} searches
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value={tabValue} index={2}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 8 }}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Your Preferences
                        </Typography>
                        {preferences.length > 0 ? (
                          <List>
                            {preferences.map((pref, index) => (
                              <React.Fragment key={pref.id}>
                                <ListItem>
                                  <ListItemIcon>
                                    <StarIcon color="primary" />
                                  </ListItemIcon>
                                  <ListItemText
                                    primary={`${pref.category}${pref.subcategory ? ` - ${pref.subcategory}` : ''}`}
                                    secondary={`${pref.location ? `${pref.location} • ` : ''}Weight: ${Math.round(pref.weight * 100)}%`}
                                  />
                                  <ListItemSecondaryAction>
                                    <IconButton edge="end" onClick={() => removePreference(pref.id)}>
                                      <DeleteIcon />
                                    </IconButton>
                                  </ListItemSecondaryAction>
                                </ListItem>
                                {index < preferences.length - 1 && <Divider />}
                              </React.Fragment>
                            ))}
                          </List>
                        ) : (
                          <Box sx={{ textAlign: 'center', py: 4 }}>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                              No preferences saved yet. Start browsing to build your profile!
                            </Typography>
                            <Button
                              variant="outlined"
                              onClick={() => window.location.href = '/marketplace'}
                              startIcon={<SearchIcon />}
                            >
                              Start Browsing
                            </Button>
                          </Box>
                        )}
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Quick Actions
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                          <Button
                            variant="outlined"
                            fullWidth
                            onClick={() => window.location.href = '/marketplace'}
                            startIcon={<SearchIcon />}
                          >
                            Browse Marketplace
                          </Button>
                          <Button
                            variant="outlined"
                            fullWidth
                            onClick={() => window.location.href = '/favorites'}
                            startIcon={<FavoriteIcon />}
                          >
                            View Favorites
                          </Button>
                          <Button
                            variant="outlined"
                            fullWidth
                            onClick={() => window.location.href = '/market-heatmap'}
                            startIcon={<TrendingUpIcon />}
                          >
                            Market Trends
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value={tabValue} index={3}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 8 }}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Privacy & Data Settings
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                          <FormControlLabel
                            control={
                              <Switch
                                checked={privacySettings.trackBehavior}
                                onChange={() => handlePrivacySettingChange('trackBehavior')}
                              />
                            }
                            label="Track my behavior for personalization"
                          />
                          <FormControlLabel
                            control={
                              <Switch
                                checked={privacySettings.personalizedAds}
                                onChange={() => handlePrivacySettingChange('personalizedAds')}
                              />
                            }
                            label="Show personalized advertisements"
                          />
                          <FormControlLabel
                            control={
                              <Switch
                                checked={privacySettings.dataSharing}
                                onChange={() => handlePrivacySettingChange('dataSharing')}
                              />
                            }
                            label="Share anonymized data for research"
                          />
                          <FormControlLabel
                            control={
                              <Switch
                                checked={privacySettings.analytics}
                                onChange={() => handlePrivacySettingChange('analytics')}
                              />
                            }
                            label="Allow analytics and performance tracking"
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Data Management
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                          <Button
                            variant="outlined"
                            fullWidth
                            onClick={handleClearData}
                            startIcon={<DeleteIcon />}
                            color="error"
                          >
                            Clear All Data
                          </Button>
                          <Button
                            variant="outlined"
                            fullWidth
                            onClick={() => {
                              // Export data functionality
                              const data = { preferences, behavior, recommendations };
                              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement('a');
                              a.href = url;
                              a.download = 'kerko-personalization-data.json';
                              a.click();
                            }}
                            startIcon={<EditIcon />}
                          >
                            Export Data
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </TabPanel>
            </Card>
          </Container>
        </Box>
        
        <Footer />
      </Box>
    </>
  );
};

export default PersonalizationPage;


