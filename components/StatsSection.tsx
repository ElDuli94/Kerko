import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  Public as PublicIcon,
  Category as CategoryIcon,
  Visibility as VisibilityIcon,
  Favorite as FavoriteIcon,
} from '@mui/icons-material';
import { useTranslation } from '../contexts/TranslationContext';

interface StatItem {
  id: string;
  title: string;
  value: string;
  icon: React.ReactElement;
  color: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const StatsSection: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { translate } = useTranslation();
  const [animatedStats, setAnimatedStats] = useState<StatItem[]>([]);

  const stats: StatItem[] = [
    {
      id: 'listings',
      title: 'Active Listings',
      value: '12,847',
      icon: <CategoryIcon />,
      color: 'primary',
      trend: { value: 12.5, isPositive: true },
    },
    {
      id: 'users',
      title: 'Happy Users',
      value: '45,231',
      icon: <PeopleIcon />,
      color: 'success',
      trend: { value: 8.3, isPositive: true },
    },
    {
      id: 'countries',
      title: 'Countries',
      value: '6',
      icon: <PublicIcon />,
      color: 'info',
    },
    {
      id: 'views',
      title: 'Monthly Views',
      value: '2.1M',
      icon: <VisibilityIcon />,
      color: 'warning',
      trend: { value: 15.7, isPositive: true },
    },
    {
      id: 'favorites',
      title: 'Saved Items',
      value: '89,456',
      icon: <FavoriteIcon />,
      color: 'error',
      trend: { value: 5.2, isPositive: true },
    },
    {
      id: 'growth',
      title: 'Growth Rate',
      value: '+24%',
      icon: <TrendingUpIcon />,
      color: 'secondary',
      trend: { value: 24, isPositive: true },
    },
  ];

  useEffect(() => {
    // Animate stats on mount
    const timer = setTimeout(() => {
      setAnimatedStats(stats);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  const getColorValue = (color: string) => {
    switch (color) {
      case 'primary':
        return theme.palette.primary.main;
      case 'success':
        return theme.palette.success.main;
      case 'info':
        return theme.palette.info.main;
      case 'warning':
        return theme.palette.warning.main;
      case 'error':
        return theme.palette.error.main;
      case 'secondary':
        return theme.palette.secondary.main;
      default:
        return theme.palette.primary.main;
    }
  };

  return (
    <Box sx={{ py: 6, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h4"
            component="h2"
            sx={{ fontWeight: 'bold', mb: 2 }}
            data-translate="Kerko by the Numbers"
          >
            {translate('Kerko by the Numbers', 'Kerko by the Numbers')}
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary" 
            sx={{ maxWidth: 600, mx: 'auto' }}
            data-translate="Join thousands of users across the Balkans who trust Kerko for their buying and selling needs."
          >
            {translate('Join thousands of users across the Balkans who trust Kerko for their buying and selling needs.', 'Join thousands of users across the Balkans who trust Kerko for their buying and selling needs.')}
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {animatedStats.map((stat, index) => (
            <Grid size={{ xs: 6, sm: 4, md: 2 }} key={stat.id}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  transition: 'all 0.3s ease-in-out',
                  transform: 'translateY(0)',
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: theme.shadows[8],
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      bgcolor: `${getColorValue(stat.color)}20`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.1)',
                        bgcolor: `${getColorValue(stat.color)}30`,
                      },
                    }}
                  >
                    <Box sx={{ color: getColorValue(stat.color), fontSize: '1.5rem' }}>
                      {stat.icon}
                    </Box>
                  </Box>
                  
                  <Typography
                    variant="h4"
                    component="div"
                    sx={{
                      fontWeight: 'bold',
                      color: getColorValue(stat.color),
                      mb: 1,
                    }}
                  >
                    {stat.value}
                  </Typography>
                  
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                    data-translate={stat.title}
                  >
                    {translate(stat.title, stat.title)}
                  </Typography>
                  
                  {stat.trend && (
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                      <TrendingUpIcon
                        fontSize="small"
                        sx={{
                          color: stat.trend.isPositive ? 'success.main' : 'error.main',
                          transform: stat.trend.isPositive ? 'none' : 'rotate(180deg)',
                        }}
                      />
                      <Typography
                        variant="caption"
                        sx={{
                          color: stat.trend.isPositive ? 'success.main' : 'error.main',
                          fontWeight: 'bold',
                        }}
                      >
                        {stat.trend.isPositive ? '+' : ''}{stat.trend.value}%
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </Box>
  );
};

export default StatsSection;
