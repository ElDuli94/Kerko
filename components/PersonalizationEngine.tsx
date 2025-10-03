import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
} from '@mui/material';
import {
  Psychology as PsychologyIcon,
  TrendingUp as TrendingUpIcon,
  Favorite as FavoriteIcon,
  Visibility as VisibilityIcon,
  Search as SearchIcon,
  LocationOn as LocationIcon,
  AttachMoney as MoneyIcon,
  Refresh as RefreshIcon,
  Settings as SettingsIcon,
  Star as StarIcon,
  ThumbUp as ThumbUpIcon,
  ThumbDown as ThumbDownIcon,
} from '@mui/icons-material';
import { usePersonalization } from '../contexts/PersonalizationContext';
import { useUser } from '../contexts/UserContext';
import { useGamification } from '../contexts/GamificationContext';
import listingsData from '../mock-data/listings.json';

interface PersonalizationEngineProps {
  onRecommendationsGenerated?: (recommendations: any) => void;
}

const PersonalizationEngine: React.FC<PersonalizationEngineProps> = ({
  onRecommendationsGenerated,
}) => {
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
    trackBehavior,
    generateRecommendations,
    getPersonalizedContent,
  } = usePersonalization();

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [insights, setInsights] = useState<any[]>([]);

  useEffect(() => {
    if (isAuthenticated && behavior.length > 0) {
      generatePersonalizedInsights();
    }
  }, [behavior, isAuthenticated]);

  const generatePersonalizedInsights = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Simulate AI analysis
    const steps = [
      'Analyzing viewing patterns...',
      'Processing search history...',
      'Evaluating preferences...',
      'Generating recommendations...',
      'Personalizing content...',
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setAnalysisProgress(((i + 1) / steps.length) * 100);
    }

    // Generate insights based on behavior
    const newInsights = generateInsightsFromBehavior();
    setInsights(newInsights);

    // Generate recommendations
    generateRecommendations();
    
    // Generate personalized content
    generatePersonalizedContent();

    setIsAnalyzing(false);
    addPoints(10, 'Generated personalized recommendations');
    updateStats({ searchesPerformed: 1 });
  };

  const generateInsightsFromBehavior = () => {
    const insights = [];

    // Analyze viewing patterns
    const viewCounts = behavior
      .filter(b => b.action === 'view')
      .reduce((acc, b) => {
        acc[b.category || 'unknown'] = (acc[b.category || 'unknown'] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    const topCategory = Object.entries(viewCounts).sort(([,a], [,b]) => b - a)[0];
    if (topCategory) {
      insights.push({
        type: 'interest',
        title: 'Primary Interest',
        description: `You're most interested in ${topCategory[0]} (${topCategory[1]} views)`,
        icon: <StarIcon color="primary" />,
        confidence: Math.min(topCategory[1] / 10, 1),
      });
    }

    // Analyze price preferences
    const prices = behavior
      .filter(b => b.price && b.action === 'view')
      .map(b => b.price!)
      .sort((a, b) => a - b);

    if (prices.length > 0) {
      const avgPrice = prices.reduce((sum, price) => sum + price, 0) / prices.length;
      const priceRange = { min: prices[0], max: prices[prices.length - 1] };
      
      insights.push({
        type: 'price',
        title: 'Price Preference',
        description: `You typically view items between ${priceRange.min.toLocaleString()} - ${priceRange.max.toLocaleString()} EUR`,
        icon: <MoneyIcon color="success" />,
        confidence: 0.8,
      });
    }

    // Analyze location preferences
    const locations = behavior
      .filter(b => b.location)
      .reduce((acc, b) => {
        acc[b.location!] = (acc[b.location!] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    const topLocation = Object.entries(locations).sort(([,a], [,b]) => b - a)[0];
    if (topLocation) {
      insights.push({
        type: 'location',
        title: 'Preferred Location',
        description: `You're most active in ${topLocation[0]} (${topLocation[1]} interactions)`,
        icon: <LocationIcon color="secondary" />,
        confidence: Math.min(topLocation[1] / 5, 1),
      });
    }

    // Analyze engagement patterns
    const favoriteCount = behavior.filter(b => b.action === 'favorite').length;
    const contactCount = behavior.filter(b => b.action === 'contact').length;
    
    if (favoriteCount > 0) {
      insights.push({
        type: 'engagement',
        title: 'High Engagement',
        description: `You've favorited ${favoriteCount} items, showing strong interest`,
        icon: <FavoriteIcon color="error" />,
        confidence: Math.min(favoriteCount / 5, 1),
      });
    }

    return insights;
  };

  const generatePersonalizedContent = () => {
    // Generate personalized listings based on behavior and preferences
    const personalizedListings = listingsData.listings
      .filter(listing => {
        // Filter based on user's most viewed categories
        const topCategories = behavior
          .filter(b => b.action === 'view' && b.category)
          .reduce((acc, b) => {
            acc[b.category!] = (acc[b.category!] || 0) + 1;
            return acc;
          }, {} as Record<string, number>);

        const userTopCategory = Object.entries(topCategories).sort(([,a], [,b]) => b - a)[0]?.[0];
        
        if (userTopCategory) {
          return listing.category === userTopCategory;
        }
        return true;
      })
      .slice(0, 8);

    // Update personalized content
    // This would typically be done through the context
    console.log('Generated personalized content:', personalizedListings);
  };

  const handlePreferenceFeedback = (insight: any, feedback: 'positive' | 'negative') => {
    // Track feedback for improving recommendations
    trackBehavior({
      action: feedback === 'positive' ? 'favorite' : 'view',
      category: insight.type,
    });

    addPoints(2, `Provided feedback on ${insight.type} insight`);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'success';
    if (confidence >= 0.6) return 'warning';
    return 'error';
  };

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 0.8) return 'High';
    if (confidence >= 0.6) return 'Medium';
    return 'Low';
  };

  if (!isAuthenticated) {
    return (
      <Card sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h6" gutterBottom>
          Personalization Available
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Sign in to get personalized recommendations based on your preferences and behavior.
        </Typography>
        <Button
          variant="contained"
          onClick={() => window.location.href = '/login'}
          startIcon={<PsychologyIcon />}
        >
          Sign In for Personalization
        </Button>
      </Card>
    );
  }

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
            <PsychologyIcon sx={{ mr: 1 }} />
            AI Personalization
          </Typography>
          <Box>
            <Tooltip title="Refresh analysis">
              <IconButton onClick={generatePersonalizedInsights} size="small">
                <RefreshIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Personalization settings">
              <IconButton size="small">
                <SettingsIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {isAnalyzing && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Analyzing your behavior and preferences...
            </Typography>
            <LinearProgress variant="determinate" value={analysisProgress} />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              {Math.round(analysisProgress)}% complete
            </Typography>
          </Box>
        )}

        {insights.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
              Your Insights
            </Typography>
            <List dense>
              {insights.map((insight, index) => (
                <React.Fragment key={index}>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon>
                      {insight.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={insight.title}
                      secondary={insight.description}
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={getConfidenceLabel(insight.confidence)}
                        size="small"
                        color={getConfidenceColor(insight.confidence) as any}
                        variant="outlined"
                      />
                      <IconButton
                        size="small"
                        onClick={() => handlePreferenceFeedback(insight, 'positive')}
                        sx={{ color: 'success.main' }}
                      >
                        <ThumbUpIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handlePreferenceFeedback(insight, 'negative')}
                        sx={{ color: 'error.main' }}
                      >
                        <ThumbDownIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </ListItem>
                  {index < insights.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </Box>
        )}

        {recommendations.categories.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
              Recommended Categories
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {recommendations.categories.map((category, index) => (
                <Chip
                  key={index}
                  label={category}
                  color="primary"
                  variant="outlined"
                  onClick={() => window.location.href = `/${category}`}
                  sx={{ cursor: 'pointer' }}
                />
              ))}
            </Box>
          </Box>
        )}

        {recommendations.locations.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
              Recommended Locations
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {recommendations.locations.map((location, index) => (
                <Chip
                  key={index}
                  label={location}
                  color="secondary"
                  variant="outlined"
                  icon={<LocationIcon />}
                  onClick={() => {
                    // Filter by location
                    console.log('Filter by location:', location);
                  }}
                  sx={{ cursor: 'pointer' }}
                />
              ))}
            </Box>
          </Box>
        )}

        {recommendations.priceRanges.length > 0 && (
          <Box>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
              Recommended Price Ranges
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {recommendations.priceRanges.map((range, index) => (
                <Chip
                  key={index}
                  label={`${range.min.toLocaleString()} - ${range.max.toLocaleString()} EUR`}
                  color="success"
                  variant="outlined"
                  icon={<MoneyIcon />}
                  onClick={() => {
                    // Filter by price range
                    console.log('Filter by price range:', range);
                  }}
                  sx={{ cursor: 'pointer' }}
                />
              ))}
            </Box>
          </Box>
        )}

        {!isPersonalized && behavior.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Start browsing to get personalized recommendations!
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
  );
};

export default PersonalizationEngine;
