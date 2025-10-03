import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';

// Types
interface UserPreference {
  id: string;
  category: string;
  subcategory?: string;
  location?: string;
  priceRange?: { min: number; max: number };
  condition?: string;
  brand?: string;
  model?: string;
  weight: number; // 0-1, how important this preference is
  lastUpdated: string;
}

interface UserBehavior {
  id: string;
  action: 'view' | 'favorite' | 'contact' | 'search' | 'purchase' | 'share';
  itemId?: string;
  category?: string;
  location?: string;
  price?: number;
  timestamp: string;
  duration?: number; // time spent viewing
}

interface PersonalizationState {
  preferences: UserPreference[];
  behavior: UserBehavior[];
  recommendations: {
    listings: any[];
    categories: string[];
    locations: string[];
    priceRanges: { min: number; max: number }[];
  };
  personalizedContent: {
    homepage: any[];
    featured: any[];
    trending: any[];
    similar: any[];
  };
  isPersonalized: boolean;
  lastUpdated: string;
}

interface PersonalizationContextType extends PersonalizationState {
  addPreference: (preference: Omit<UserPreference, 'id' | 'lastUpdated'>) => void;
  updatePreference: (id: string, updates: Partial<UserPreference>) => void;
  removePreference: (id: string) => void;
  trackBehavior: (behavior: Omit<UserBehavior, 'id' | 'timestamp'>) => void;
  generateRecommendations: () => void;
  getPersonalizedContent: (type: 'homepage' | 'featured' | 'trending' | 'similar') => any[];
  clearPersonalization: () => void;
}

// Action types
type PersonalizationAction =
  | { type: 'ADD_PREFERENCE'; payload: UserPreference }
  | { type: 'UPDATE_PREFERENCE'; payload: { id: string; updates: Partial<UserPreference> } }
  | { type: 'REMOVE_PREFERENCE'; payload: string }
  | { type: 'TRACK_BEHAVIOR'; payload: UserBehavior }
  | { type: 'GENERATE_RECOMMENDATIONS'; payload: any }
  | { type: 'UPDATE_PERSONALIZED_CONTENT'; payload: { type: string; content: any[] } }
  | { type: 'CLEAR_PERSONALIZATION' }
  | { type: 'LOAD_DATA'; payload: PersonalizationState };

// Initial state
const initialState: PersonalizationState = {
  preferences: [],
  behavior: [],
  recommendations: {
    listings: [],
    categories: [],
    locations: [],
    priceRanges: [],
  },
  personalizedContent: {
    homepage: [],
    featured: [],
    trending: [],
    similar: [],
  },
  isPersonalized: false,
  lastUpdated: new Date().toISOString(),
};

// Reducer
const personalizationReducer = (state: PersonalizationState, action: PersonalizationAction): PersonalizationState => {
  switch (action.type) {
    case 'ADD_PREFERENCE': {
      const newPreference = {
        ...action.payload,
        id: Date.now().toString(),
        lastUpdated: new Date().toISOString(),
      };
      return {
        ...state,
        preferences: [...state.preferences, newPreference],
        lastUpdated: new Date().toISOString(),
      };
    }
    
    case 'UPDATE_PREFERENCE': {
      return {
        ...state,
        preferences: state.preferences.map(pref =>
          pref.id === action.payload.id
            ? { ...pref, ...action.payload.updates, lastUpdated: new Date().toISOString() }
            : pref
        ),
        lastUpdated: new Date().toISOString(),
      };
    }
    
    case 'REMOVE_PREFERENCE': {
      return {
        ...state,
        preferences: state.preferences.filter(pref => pref.id !== action.payload),
        lastUpdated: new Date().toISOString(),
      };
    }
    
    case 'TRACK_BEHAVIOR': {
      const newBehavior = {
        ...action.payload,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
      };
      return {
        ...state,
        behavior: [...state.behavior, newBehavior].slice(-1000), // Keep last 1000 behaviors
        lastUpdated: new Date().toISOString(),
      };
    }
    
    case 'GENERATE_RECOMMENDATIONS': {
      return {
        ...state,
        recommendations: action.payload,
        isPersonalized: true,
        lastUpdated: new Date().toISOString(),
      };
    }
    
    case 'UPDATE_PERSONALIZED_CONTENT': {
      return {
        ...state,
        personalizedContent: {
          ...state.personalizedContent,
          [action.payload.type]: action.payload.content,
        },
        lastUpdated: new Date().toISOString(),
      };
    }
    
    case 'CLEAR_PERSONALIZATION': {
      return {
        ...initialState,
        lastUpdated: new Date().toISOString(),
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
const PersonalizationContext = createContext<PersonalizationContextType | undefined>(undefined);

// Provider component
export const PersonalizationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(personalizationReducer, initialState);

  const addPreference = (preference: Omit<UserPreference, 'id' | 'lastUpdated'>) => {
    const newPreference: UserPreference = {
      ...preference,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_PREFERENCE', payload: newPreference });
  };

  const updatePreference = (id: string, updates: Partial<UserPreference>) => {
    dispatch({ type: 'UPDATE_PREFERENCE', payload: { id, updates } });
  };

  const removePreference = (id: string) => {
    dispatch({ type: 'REMOVE_PREFERENCE', payload: id });
  };

  const trackBehavior = (behavior: Omit<UserBehavior, 'id' | 'timestamp'>) => {
    const newBehavior: UserBehavior = {
      ...behavior,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    dispatch({ type: 'TRACK_BEHAVIOR', payload: newBehavior });
  };

  const generateRecommendations = () => {
    // Simulate AI-powered recommendation generation
    const recommendations = {
      listings: [], // Will be populated with actual listings
      categories: ['cars', 'real-estate', 'jobs'],
      locations: ['Belgrade', 'Zagreb', 'Sarajevo'],
      priceRanges: [{ min: 1000, max: 5000 }, { min: 10000, max: 50000 }],
    };
    
    dispatch({ type: 'GENERATE_RECOMMENDATIONS', payload: recommendations });
  };

  const getPersonalizedContent = (type: 'homepage' | 'featured' | 'trending' | 'similar') => {
    return state.personalizedContent[type] || [];
  };

  const clearPersonalization = () => {
    dispatch({ type: 'CLEAR_PERSONALIZATION' });
  };

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('personalizationData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        dispatch({ type: 'LOAD_DATA', payload: parsedData });
      } catch (error) {
        console.error('Error loading personalization data:', error);
      }
    }
  }, []);

  // Save data to localStorage on state change
  useEffect(() => {
    localStorage.setItem('personalizationData', JSON.stringify(state));
  }, [state]);

  const value: PersonalizationContextType = {
    ...state,
    addPreference,
    updatePreference,
    removePreference,
    trackBehavior,
    generateRecommendations,
    getPersonalizedContent,
    clearPersonalization,
  };

  return (
    <PersonalizationContext.Provider value={value}>
      {children}
    </PersonalizationContext.Provider>
  );
};

// Hook to use the context
export const usePersonalization = (): PersonalizationContextType => {
  const context = useContext(PersonalizationContext);
  if (context === undefined) {
    throw new Error('usePersonalization must be used within a PersonalizationProvider');
  }
  return context;
};
