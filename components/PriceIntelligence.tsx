import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  Grid,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  Alert,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  TrendingFlat as TrendingFlatIcon,
  AttachMoney as MoneyIcon,
  Timeline as TimelineIcon,
  Lightbulb as LightbulbIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

interface PriceData {
  current: number;
  average: number;
  min: number;
  max: number;
  trend: 'up' | 'down' | 'stable';
  confidence: number;
  recommendation: 'good' | 'fair' | 'high' | 'low';
  marketPosition: number; // percentile
  priceHistory: Array<{
    date: string;
    price: number;
  }>;
  similarItems: Array<{
    id: string;
    title: string;
    price: number;
    location: string;
  }>;
}

interface PriceIntelligenceProps {
  item: {
    id: string;
    title: string;
    price: number;
    category: string;
    location: string;
    specifications?: any;
  };
}

const PriceIntelligence: React.FC<PriceIntelligenceProps> = ({ item }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [priceData, setPriceData] = useState<PriceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Simulate AI price analysis
    const analyzePrice = async () => {
      setIsLoading(true);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock price analysis based on item data
      const basePrice = item.price;
      const variation = 0.2; // 20% variation
      
      const mockPriceData: PriceData = {
        current: basePrice,
        average: basePrice * (0.9 + Math.random() * 0.2),
        min: basePrice * (0.7 + Math.random() * 0.1),
        max: basePrice * (1.1 + Math.random() * 0.2),
        trend: Math.random() > 0.5 ? 'up' : Math.random() > 0.5 ? 'down' : 'stable',
        confidence: 0.75 + Math.random() * 0.2,
        recommendation: basePrice < basePrice * 0.9 ? 'good' : basePrice > basePrice * 1.1 ? 'high' : 'fair',
        marketPosition: Math.floor(Math.random() * 100),
        priceHistory: generatePriceHistory(basePrice),
        similarItems: generateSimilarItems(basePrice, item.category),
      };
      
      setPriceData(mockPriceData);
      setIsLoading(false);
    };

    analyzePrice();
  }, [item]);

  const generatePriceHistory = (basePrice: number) => {
    const history = [];
    const today = new Date();
    
    for (let i = 30; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      const variation = (Math.random() - 0.5) * 0.1; // ±5% daily variation
      const price = basePrice * (1 + variation);
      
      history.push({
        date: date.toISOString().split('T')[0],
        price: Math.round(price),
      });
    }
    
    return history;
  };

  const generateSimilarItems = (basePrice: number, category: string) => {
    const items = [];
    const locations = ['Belgrade', 'Zagreb', 'Sarajevo', 'Skopje', 'Tirana'];
    
    for (let i = 0; i < 5; i++) {
      const variation = (Math.random() - 0.5) * 0.3; // ±15% price variation
      const price = basePrice * (1 + variation);
      
      items.push({
        id: `similar-${i}`,
        title: `Similar ${category} item ${i + 1}`,
        price: Math.round(price),
        location: locations[Math.floor(Math.random() * locations.length)],
      });
    }
    
    return items.sort((a, b) => a.price - b.price);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUpIcon color="success" />;
      case 'down':
        return <TrendingDownIcon color="error" />;
      default:
        return <TrendingFlatIcon color="info" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'success';
      case 'down':
        return 'error';
      default:
        return 'info';
    }
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'good':
        return 'success';
      case 'fair':
        return 'info';
      case 'high':
        return 'warning';
      case 'low':
        return 'error';
      default:
        return 'default';
    }
  };

  const getRecommendationText = (recommendation: string) => {
    switch (recommendation) {
      case 'good':
        return 'Good Price';
      case 'fair':
        return 'Fair Price';
      case 'high':
        return 'Price Too High';
      case 'low':
        return 'Price Too Low';
      default:
        return 'Unknown';
    }
  };

  const getMarketPositionText = (position: number) => {
    if (position < 25) return 'Below Market';
    if (position < 75) return 'Market Average';
    return 'Above Market';
  };

  const getMarketPositionColor = (position: number) => {
    if (position < 25) return 'success';
    if (position < 75) return 'info';
    return 'warning';
  };

  if (isLoading) {
    return (
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <LinearProgress sx={{ flexGrow: 1 }} />
            <Typography variant="body2" color="text.secondary">
              Analyzing price...
            </Typography>
          </Box>
        </CardContent>
      </Card>
    );
  }

  if (!priceData) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        Unable to analyze price data for this item.
      </Alert>
    );
  }

  const priceDifference = priceData.current - priceData.average;
  const priceDifferencePercent = (priceDifference / priceData.average) * 100;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <MoneyIcon color="primary" />
            Price Intelligence
          </Typography>
          <IconButton
            size="small"
            onClick={() => setShowDetails(!showDetails)}
            sx={{ color: 'primary.main' }}
          >
            <TimelineIcon />
          </IconButton>
        </Box>

        {/* Price Analysis Summary */}
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                {priceData.current.toLocaleString()} EUR
              </Typography>
              <Chip
                icon={getTrendIcon(priceData.trend)}
                label={`${priceData.trend.toUpperCase()}`}
                color={getTrendColor(priceData.trend) as any}
                size="small"
              />
            </Box>
            <Typography variant="body2" color="text.secondary">
              vs. market average: {priceData.average.toLocaleString()} EUR
              {priceDifference !== 0 && (
                <span style={{ color: priceDifference > 0 ? theme.palette.error.main : theme.palette.success.main }}>
                  ({priceDifference > 0 ? '+' : ''}{priceDifferencePercent.toFixed(1)}%)
                </span>
              )}
            </Typography>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Chip
                icon={<LightbulbIcon />}
                label={getRecommendationText(priceData.recommendation)}
                color={getRecommendationColor(priceData.recommendation) as any}
                size="small"
              />
              <Chip
                label={getMarketPositionText(priceData.marketPosition)}
                color={getMarketPositionColor(priceData.marketPosition) as any}
                variant="outlined"
                size="small"
              />
            </Box>
            <Typography variant="body2" color="text.secondary">
              Confidence: {Math.round(priceData.confidence * 100)}%
            </Typography>
          </Grid>
        </Grid>

        {/* Price Range */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Market Price Range
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" color="success.main">
              {priceData.min.toLocaleString()} EUR
            </Typography>
            <Box sx={{ flexGrow: 1, height: 8, bgcolor: 'grey.200', borderRadius: 1, position: 'relative' }}>
              <Box
                sx={{
                  position: 'absolute',
                  left: `${((priceData.current - priceData.min) / (priceData.max - priceData.min)) * 100}%`,
                  top: -4,
                  width: 16,
                  height: 16,
                  bgcolor: 'primary.main',
                  borderRadius: '50%',
                  border: '2px solid white',
                  boxShadow: 1,
                }}
              />
            </Box>
            <Typography variant="body2" color="error.main">
              {priceData.max.toLocaleString()} EUR
            </Typography>
          </Box>
        </Box>

        {/* Detailed Analysis */}
        {showDetails && (
          <Box sx={{ mt: 3, pt: 3, borderTop: 1, borderColor: 'divider' }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Detailed Analysis
            </Typography>
            
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Similar Items in Market
                </Typography>
                {priceData.similarItems.map((similarItem, index) => (
                  <Box
                    key={similarItem.id}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      py: 1,
                      borderBottom: index < priceData.similarItems.length - 1 ? 1 : 0,
                      borderColor: 'divider',
                    }}
                  >
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {similarItem.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {similarItem.location}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      {similarItem.price.toLocaleString()} EUR
                    </Typography>
                  </Box>
                ))}
              </Grid>
              
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Price Insights
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircleIcon color="success" fontSize="small" />
                    <Typography variant="body2">
                      Market position: {priceData.marketPosition}th percentile
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircleIcon color="info" fontSize="small" />
                    <Typography variant="body2">
                      Price trend: {priceData.trend} over last 30 days
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircleIcon color="primary" fontSize="small" />
                    <Typography variant="body2">
                      Based on {priceData.similarItems.length} similar items
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Recommendations */}
        <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
            <LightbulbIcon color="primary" fontSize="small" />
            AI Recommendations
          </Typography>
          {priceData.recommendation === 'good' && (
            <Typography variant="body2" color="success.main">
              ✅ This is a great price! The item is priced below market average.
            </Typography>
          )}
          {priceData.recommendation === 'fair' && (
            <Typography variant="body2" color="info.main">
              ℹ️ This price is fair and aligns with market expectations.
            </Typography>
          )}
          {priceData.recommendation === 'high' && (
            <Typography variant="body2" color="warning.main">
              ⚠️ Consider negotiating - this price is above market average.
            </Typography>
          )}
          {priceData.recommendation === 'low' && (
            <Typography variant="body2" color="error.main">
              🚨 This price seems unusually low. Verify item condition and authenticity.
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default PriceIntelligence;


