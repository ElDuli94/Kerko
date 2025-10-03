import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Types
interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'listing' | 'social' | 'exploration' | 'transaction' | 'special';
  points: number;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
}

interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  earned: boolean;
  earnedAt?: string;
}

interface UserStats {
  totalPoints: number;
  level: number;
  listingsCreated: number;
  listingsSold: number;
  itemsFavorited: number;
  searchesPerformed: number;
  messagesSent: number;
  profileViews: number;
  daysActive: number;
  streak: number;
}

interface GamificationState {
  achievements: Achievement[];
  badges: Badge[];
  userStats: UserStats;
  notifications: string[];
  leaderboard: Array<{
    id: string;
    name: string;
    points: number;
    level: number;
    avatar?: string;
  }>;
}

interface GamificationContextType extends GamificationState {
  unlockAchievement: (achievementId: string) => void;
  earnBadge: (badgeId: string) => void;
  updateStats: (stats: Partial<UserStats>) => void;
  addPoints: (points: number, reason: string) => void;
  clearNotifications: () => void;
  getNextLevelPoints: () => number;
  getLevelProgress: () => number;
}

// Action types
type GamificationAction =
  | { type: 'UNLOCK_ACHIEVEMENT'; payload: string }
  | { type: 'EARN_BADGE'; payload: string }
  | { type: 'UPDATE_STATS'; payload: Partial<UserStats> }
  | { type: 'ADD_POINTS'; payload: { points: number; reason: string } }
  | { type: 'CLEAR_NOTIFICATIONS' }
  | { type: 'LOAD_DATA'; payload: GamificationState };

// Initial achievements
const initialAchievements: Achievement[] = [
  {
    id: 'first_listing',
    title: 'First Steps',
    description: 'Create your first listing',
    icon: '🎯',
    category: 'listing',
    points: 50,
    unlocked: false,
    progress: 0,
    maxProgress: 1,
  },
  {
    id: 'power_seller',
    title: 'Power Seller',
    description: 'Create 10 listings',
    icon: '💪',
    category: 'listing',
    points: 200,
    unlocked: false,
    progress: 0,
    maxProgress: 10,
  },
  {
    id: 'social_butterfly',
    title: 'Social Butterfly',
    description: 'Send 50 messages',
    icon: '🦋',
    category: 'social',
    points: 150,
    unlocked: false,
    progress: 0,
    maxProgress: 50,
  },
  {
    id: 'explorer',
    title: 'Explorer',
    description: 'Perform 100 searches',
    icon: '🔍',
    category: 'exploration',
    points: 100,
    unlocked: false,
    progress: 0,
    maxProgress: 100,
  },
  {
    id: 'favorite_collector',
    title: 'Favorite Collector',
    description: 'Add 25 items to favorites',
    icon: '❤️',
    category: 'exploration',
    points: 75,
    unlocked: false,
    progress: 0,
    maxProgress: 25,
  },
  {
    id: 'early_bird',
    title: 'Early Bird',
    description: 'Be active for 7 consecutive days',
    icon: '🐦',
    category: 'special',
    points: 300,
    unlocked: false,
    progress: 0,
    maxProgress: 7,
  },
  {
    id: 'trendsetter',
    title: 'Trendsetter',
    description: 'Create a listing that gets 100+ views',
    icon: '📈',
    category: 'listing',
    points: 250,
    unlocked: false,
    progress: 0,
    maxProgress: 100,
  },
  {
    id: 'negotiator',
    title: 'Master Negotiator',
    description: 'Complete 5 successful transactions',
    icon: '🤝',
    category: 'transaction',
    points: 400,
    unlocked: false,
    progress: 0,
    maxProgress: 5,
  },
];

// Initial badges
const initialBadges: Badge[] = [
  {
    id: 'verified_seller',
    title: 'Verified Seller',
    description: 'Complete profile verification',
    icon: '✅',
    color: 'success',
    earned: false,
  },
  {
    id: 'quick_responder',
    title: 'Quick Responder',
    description: 'Respond to messages within 1 hour',
    icon: '⚡',
    color: 'warning',
    earned: false,
  },
  {
    id: 'photo_pro',
    title: 'Photo Pro',
    description: 'Upload high-quality photos for all listings',
    icon: '📸',
    color: 'info',
    earned: false,
  },
  {
    id: 'community_helper',
    title: 'Community Helper',
    description: 'Help other users in forums',
    icon: '🤗',
    color: 'secondary',
    earned: false,
  },
  {
    id: 'market_expert',
    title: 'Market Expert',
    description: 'Provide accurate pricing for items',
    icon: '💰',
    color: 'primary',
    earned: false,
  },
];

// Initial state
const initialState: GamificationState = {
  achievements: initialAchievements,
  badges: initialBadges,
  userStats: {
    totalPoints: 0,
    level: 1,
    listingsCreated: 0,
    listingsSold: 0,
    itemsFavorited: 0,
    searchesPerformed: 0,
    messagesSent: 0,
    profileViews: 0,
    daysActive: 1,
    streak: 1,
  },
  notifications: [],
  leaderboard: [
    { id: 'user1', name: 'Marko P.', points: 2450, level: 8, avatar: 'https://i.pravatar.cc/150?img=1' },
    { id: 'user2', name: 'Ana M.', points: 1890, level: 6, avatar: 'https://i.pravatar.cc/150?img=2' },
    { id: 'user3', name: 'Petar S.', points: 1650, level: 5, avatar: 'https://i.pravatar.cc/150?img=3' },
    { id: 'user4', name: 'Elena K.', points: 1420, level: 4, avatar: 'https://i.pravatar.cc/150?img=4' },
    { id: 'user5', name: 'Luka D.', points: 1200, level: 4, avatar: 'https://i.pravatar.cc/150?img=5' },
  ],
};

// Reducer
const gamificationReducer = (state: GamificationState, action: GamificationAction): GamificationState => {
  switch (action.type) {
    case 'UNLOCK_ACHIEVEMENT': {
      const achievement = state.achievements.find(a => a.id === action.payload);
      if (achievement && !achievement.unlocked) {
        const updatedAchievements = state.achievements.map(a =>
          a.id === action.payload
            ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() }
            : a
        );
        
        return {
          ...state,
          achievements: updatedAchievements,
          userStats: {
            ...state.userStats,
            totalPoints: state.userStats.totalPoints + achievement.points,
          },
          notifications: [
            ...state.notifications,
            `🎉 Achievement unlocked: ${achievement.title}! (+${achievement.points} points)`
          ],
        };
      }
      return state;
    }
    
    case 'EARN_BADGE': {
      const badge = state.badges.find(b => b.id === action.payload);
      if (badge && !badge.earned) {
        const updatedBadges = state.badges.map(b =>
          b.id === action.payload
            ? { ...b, earned: true, earnedAt: new Date().toISOString() }
            : b
        );
        
        return {
          ...state,
          badges: updatedBadges,
          notifications: [
            ...state.notifications,
            `🏆 Badge earned: ${badge.title}!`
          ],
        };
      }
      return state;
    }
    
    case 'UPDATE_STATS': {
      const newStats = { ...state.userStats, ...action.payload };
      
      // Check for level up
      const newLevel = Math.floor(newStats.totalPoints / 500) + 1;
      const leveledUp = newLevel > state.userStats.level;
      
      // Check achievements
      const updatedAchievements = state.achievements.map(achievement => {
        if (achievement.unlocked) return achievement;
        
        let progress = achievement.progress;
        switch (achievement.id) {
          case 'first_listing':
            progress = newStats.listingsCreated;
            break;
          case 'power_seller':
            progress = newStats.listingsCreated;
            break;
          case 'social_butterfly':
            progress = newStats.messagesSent;
            break;
          case 'explorer':
            progress = newStats.searchesPerformed;
            break;
          case 'favorite_collector':
            progress = newStats.itemsFavorited;
            break;
          case 'early_bird':
            progress = newStats.streak;
            break;
          case 'trendsetter':
            progress = Math.min(newStats.profileViews, 100);
            break;
          case 'negotiator':
            progress = newStats.listingsSold;
            break;
        }
        
        return { ...achievement, progress };
      });
      
      return {
        ...state,
        userStats: newStats,
        achievements: updatedAchievements,
        notifications: leveledUp
          ? [
              ...state.notifications,
              `🎊 Level up! You're now level ${newLevel}!`
            ]
          : state.notifications,
      };
    }
    
    case 'ADD_POINTS': {
      const newTotalPoints = state.userStats.totalPoints + action.payload.points;
      const newLevel = Math.floor(newTotalPoints / 500) + 1;
      const leveledUp = newLevel > state.userStats.level;
      
      return {
        ...state,
        userStats: {
          ...state.userStats,
          totalPoints: newTotalPoints,
          level: newLevel,
        },
        notifications: [
          ...state.notifications,
          `+${action.payload.points} points: ${action.payload.reason}${leveledUp ? ' (Level up!)' : ''}`
        ],
      };
    }
    
    case 'CLEAR_NOTIFICATIONS': {
      return {
        ...state,
        notifications: [],
      };
    }
    
    case 'LOAD_DATA': {
      return action.payload;
    }
    
    default:
      return state;
  }
};

// Context
const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

// Provider component
export const GamificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gamificationReducer, initialState);

  const unlockAchievement = (achievementId: string) => {
    dispatch({ type: 'UNLOCK_ACHIEVEMENT', payload: achievementId });
  };

  const earnBadge = (badgeId: string) => {
    dispatch({ type: 'EARN_BADGE', payload: badgeId });
  };

  const updateStats = (stats: Partial<UserStats>) => {
    dispatch({ type: 'UPDATE_STATS', payload: stats });
  };

  const addPoints = (points: number, reason: string) => {
    dispatch({ type: 'ADD_POINTS', payload: { points, reason } });
  };

  const clearNotifications = () => {
    dispatch({ type: 'CLEAR_NOTIFICATIONS' });
  };

  const getNextLevelPoints = () => {
    const currentLevelPoints = (state.userStats.level - 1) * 500;
    const nextLevelPoints = state.userStats.level * 500;
    return nextLevelPoints - state.userStats.totalPoints;
  };

  const getLevelProgress = () => {
    const currentLevelPoints = (state.userStats.level - 1) * 500;
    const nextLevelPoints = state.userStats.level * 500;
    const progress = state.userStats.totalPoints - currentLevelPoints;
    const total = nextLevelPoints - currentLevelPoints;
    return (progress / total) * 100;
  };

  const value: GamificationContextType = {
    ...state,
    unlockAchievement,
    earnBadge,
    updateStats,
    addPoints,
    clearNotifications,
    getNextLevelPoints,
    getLevelProgress,
  };

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  );
};

// Hook to use the context
export const useGamification = (): GamificationContextType => {
  const context = useContext(GamificationContext);
  if (context === undefined) {
    throw new Error('useGamification must be used within a GamificationProvider');
  }
  return context;
};


