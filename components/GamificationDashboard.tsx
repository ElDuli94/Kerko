import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Grid,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Badge,
  useTheme,
  useMediaQuery,
  Tabs,
  Tab,
  Paper,
} from '@mui/material';
import {
  EmojiEvents as TrophyIcon,
  Star as StarIcon,
  TrendingUp as TrendingIcon,
  Notifications as NotificationIcon,
  Close as CloseIcon,
  AutoAwesome as SparkleIcon,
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
      id={`gamification-tabpanel-${index}`}
      aria-labelledby={`gamification-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const GamificationDashboard: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [tabValue, setTabValue] = useState(0);
  
  const {
    achievements,
    badges,
    userStats,
    notifications,
    leaderboard,
    getNextLevelPoints,
    getLevelProgress,
    clearNotifications,
  } = useGamification();

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const getLevelColor = (level: number) => {
    if (level >= 10) return 'error';
    if (level >= 7) return 'warning';
    if (level >= 4) return 'info';
    return 'primary';
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'listing': return '📝';
      case 'social': return '👥';
      case 'exploration': return '🔍';
      case 'transaction': return '💰';
      case 'special': return '⭐';
      default: return '🏆';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'listing': return 'primary';
      case 'social': return 'secondary';
      case 'exploration': return 'info';
      case 'transaction': return 'success';
      case 'special': return 'warning';
      default: return 'default';
    }
  };

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const lockedAchievements = achievements.filter(a => !a.unlocked);
  const earnedBadges = badges.filter(b => b.earned);
  const availableBadges = badges.filter(b => !b.earned);

  return (
    <Box sx={{ width: '100%' }}>
      {/* Level Progress Card */}
      <Card sx={{ mb: 3, background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`, color: 'white' }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                Level {userStats.level}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                {userStats.totalPoints} points
              </Typography>
            </Box>
            <Avatar
              sx={{
                width: 60,
                height: 60,
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                fontSize: '1.5rem',
              }}
            >
              {userStats.level}
            </Avatar>
          </Box>
          
          <Box sx={{ mb: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2">Progress to Level {userStats.level + 1}</Typography>
              <Typography variant="body2">{getNextLevelPoints()} points to go</Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={getLevelProgress()}
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                '& .MuiLinearProgress-bar': {
                  bgcolor: 'white',
                },
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Notifications */}
      {notifications.length > 0 && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <NotificationIcon color="primary" />
                Recent Activity
              </Typography>
              <IconButton size="small" onClick={clearNotifications}>
                <CloseIcon />
              </IconButton>
            </Box>
            <List dense>
              {notifications.slice(-5).map((notification, index) => (
                <ListItem key={index}>
                  <ListItemText
                    primary={notification}
                    sx={{ '& .MuiListItemText-primary': { fontSize: '0.9rem' } }}
                  />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      )}

      {/* Stats Overview */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 6, sm: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                {userStats.listingsCreated}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Listings Created
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 6, sm: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="success.main" sx={{ fontWeight: 'bold' }}>
                {userStats.listingsSold}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Items Sold
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 6, sm: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="error.main" sx={{ fontWeight: 'bold' }}>
                {userStats.itemsFavorited}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Favorites
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 6, sm: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="info.main" sx={{ fontWeight: 'bold' }}>
                {userStats.searchesPerformed}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Searches
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Paper sx={{ width: '100%' }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant={isMobile ? 'scrollable' : 'standard'}
          scrollButtons="auto"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label={`Achievements (${unlockedAchievements.length}/${achievements.length})`} />
          <Tab label={`Badges (${earnedBadges.length}/${badges.length})`} />
          <Tab label="Leaderboard" />
        </Tabs>

        {/* Achievements Tab */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={2}>
            {/* Unlocked Achievements */}
            {unlockedAchievements.map((achievement) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={achievement.id}>
                <Card sx={{ height: '100%', border: '2px solid', borderColor: 'success.main' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Typography variant="h4">{achievement.icon}</Typography>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                          {achievement.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          +{achievement.points} points
                        </Typography>
                      </Box>
                      <Chip
                        label="Unlocked"
                        color="success"
                        size="small"
                        icon={<SparkleIcon />}
                      />
                    </Box>
                    <Typography variant="body2">
                      {achievement.description}
                    </Typography>
                    {achievement.unlockedAt && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                        Unlocked: {new Date(achievement.unlockedAt).toLocaleDateString()}
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}

            {/* Locked Achievements */}
            {lockedAchievements.map((achievement) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={achievement.id}>
                <Card sx={{ height: '100%', opacity: 0.6 }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Typography variant="h4" sx={{ filter: 'grayscale(100%)' }}>
                        {achievement.icon}
                      </Typography>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                          {achievement.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          +{achievement.points} points
                        </Typography>
                      </Box>
                      <Chip
                        label={getCategoryIcon(achievement.category)}
                        color={getCategoryColor(achievement.category) as any}
                        size="small"
                        variant="outlined"
                      />
                    </Box>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      {achievement.description}
                    </Typography>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="caption">Progress</Typography>
                        <Typography variant="caption">
                          {achievement.progress}/{achievement.maxProgress}
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={(achievement.progress / achievement.maxProgress) * 100}
                        sx={{ height: 6, borderRadius: 3 }}
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </TabPanel>

        {/* Badges Tab */}
        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={2}>
            {/* Earned Badges */}
            {earnedBadges.map((badge) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={badge.id}>
                <Card sx={{ height: '100%', border: '2px solid', borderColor: `${badge.color}.main` }}>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h3" sx={{ mb: 2 }}>
                      {badge.icon}
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                      {badge.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {badge.description}
                    </Typography>
                    <Chip
                      label="Earned"
                      color={badge.color as any}
                      size="small"
                      icon={<StarIcon />}
                    />
                    {badge.earnedAt && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                        Earned: {new Date(badge.earnedAt).toLocaleDateString()}
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}

            {/* Available Badges */}
            {availableBadges.map((badge) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={badge.id}>
                <Card sx={{ height: '100%', opacity: 0.6 }}>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h3" sx={{ mb: 2, filter: 'grayscale(100%)' }}>
                      {badge.icon}
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                      {badge.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {badge.description}
                    </Typography>
                    <Chip
                      label="Locked"
                      color="default"
                      size="small"
                      variant="outlined"
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </TabPanel>

        {/* Leaderboard Tab */}
        <TabPanel value={tabValue} index={2}>
          <List>
            {leaderboard.map((user, index) => (
              <ListItem key={user.id} sx={{ py: 2 }}>
                <ListItemAvatar>
                  <Badge
                    badgeContent={index + 1}
                    color={index === 0 ? 'error' : index === 1 ? 'warning' : index === 2 ? 'info' : 'default'}
                    anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
                  >
                    <Avatar src={user.avatar} sx={{ width: 50, height: 50 }}>
                      {user.name.charAt(0)}
                    </Avatar>
                  </Badge>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        {user.name}
                      </Typography>
                      {index < 3 && (
                        <TrophyIcon
                          sx={{
                            color: index === 0 ? 'gold' : index === 1 ? 'silver' : '#CD7F32',
                            fontSize: '1.2rem',
                          }}
                        />
                      )}
                    </Box>
                  }
                  secondary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        Level {user.level}
                      </Typography>
                      <Typography variant="body2" color="primary" sx={{ fontWeight: 'bold' }}>
                        {user.points.toLocaleString()} points
                      </Typography>
                    </Box>
                  }
                />
                <ListItemSecondaryAction>
                  <Chip
                    label={`#${index + 1}`}
                    color={index < 3 ? 'primary' : 'default'}
                    variant={index < 3 ? 'filled' : 'outlined'}
                  />
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </TabPanel>
      </Paper>
    </Box>
  );
};

export default GamificationDashboard;


