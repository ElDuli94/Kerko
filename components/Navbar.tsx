import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  InputBase,
  Badge,
  Avatar,
  Divider,
  useTheme,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Search as SearchIcon,
  Menu as MenuIcon,
  Language as LanguageIcon,
  LocationOn as LocationIcon,
  Favorite as FavoriteIcon,
  Person as PersonIcon,
  Add as AddIcon,
  Notifications as NotificationsIcon,
  Message as MessageIcon,
  Map as MapIcon,
  Psychology as PsychologyIcon,
  CameraAlt as CameraIcon,
  Analytics as AnalyticsIcon,
} from '@mui/icons-material';
import { useUser } from '../contexts/UserContext';
import { useSearch } from '../contexts/SearchContext';
import { useTranslation } from '../contexts/TranslationContext';
import AISearch from './AISearch';
import LanguageSelector from './LanguageSelector';

const Navbar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, isAuthenticated, logout } = useUser();
  const { currentFilters, updateFilters } = useSearch();
  const { translate } = useTranslation();
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locationAnchor, setLocationAnchor] = useState<null | HTMLElement>(null);
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const countries = [
    { code: 'RS', name: 'Serbia', flag: '🇷🇸' },
    { code: 'HR', name: 'Croatia', flag: '🇭🇷' },
    { code: 'BA', name: 'Bosnia', flag: '🇧🇦' },
    { code: 'AL', name: 'Albania', flag: '🇦🇱' },
    { code: 'MK', name: 'North Macedonia', flag: '🇲🇰' },
    { code: 'XK', name: 'Kosovo', flag: '🇽🇰' },
  ];


  const categories = [
    { id: 'marketplace', name: 'Marketplace', icon: '🏪' },
    { id: 'cars', name: 'Cars', icon: '🚗' },
    { id: 'motorcycles', name: 'Motorcycles', icon: '🏍️' },
    { id: 'boats', name: 'Boats', icon: '⛵' },
    { id: 'real-estate', name: 'Real Estate', icon: '🏠' },
    { id: 'jobs', name: 'Jobs', icon: '💼' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      updateFilters({ searchQuery: searchQuery.trim() });
      // Navigate to search results
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const handleCategoryClick = (categoryId: string) => {
    updateFilters({ category: categoryId });
    window.location.href = `/${categoryId}`;
  };

  const drawer = (
    <Box sx={{ width: 250 }}>
      <List>
        <ListItem>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: theme.palette.primary.main }}>
            Kerko
          </Typography>
        </ListItem>
        <Divider />
        {categories.map((category) => (
          <ListItem
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            sx={{ cursor: 'pointer' }}
          >
            <ListItemText 
              primary={`${category.icon} ${category.name}`}
              sx={{ pl: 1 }}
            />
          </ListItem>
        ))}
        <Divider />
        <ListItem onClick={() => window.location.href = '/market-heatmap'} sx={{ cursor: 'pointer' }}>
          <ListItemIcon>
            <MapIcon />
          </ListItemIcon>
          <ListItemText primary="🗺️ Market Map" />
        </ListItem>
        <ListItem onClick={() => window.location.href = '/personalization'} sx={{ cursor: 'pointer' }}>
          <ListItemIcon>
            <PsychologyIcon />
          </ListItemIcon>
          <ListItemText primary="🎯 Personalization" />
        </ListItem>
        <ListItem onClick={() => window.location.href = '/image-search'} sx={{ cursor: 'pointer' }}>
          <ListItemIcon>
            <CameraIcon />
          </ListItemIcon>
          <ListItemText primary="📸 Image Search" />
        </ListItem>
        <ListItem onClick={() => window.location.href = '/analytics'} sx={{ cursor: 'pointer' }}>
          <ListItemIcon>
            <AnalyticsIcon />
          </ListItemIcon>
          <ListItemText primary="📊 Analytics" />
        </ListItem>
        <Divider />
        {isAuthenticated ? (
          <>
            <ListItem onClick={() => window.location.href = '/my-listings'} sx={{ cursor: 'pointer' }}>
              <ListItemIcon>
                <AddIcon />
              </ListItemIcon>
              <ListItemText primary="My Listings" />
            </ListItem>
            <ListItem onClick={() => window.location.href = '/favorites'} sx={{ cursor: 'pointer' }}>
              <ListItemIcon>
                <FavoriteIcon />
              </ListItemIcon>
              <ListItemText primary="Favorites" />
            </ListItem>
            <ListItem onClick={() => window.location.href = '/messages'} sx={{ cursor: 'pointer' }}>
              <ListItemIcon>
                <MessageIcon />
              </ListItemIcon>
              <ListItemText primary="Messages" />
            </ListItem>
            <ListItem onClick={() => window.location.href = '/saved-searches'} sx={{ cursor: 'pointer' }}>
              <ListItemIcon>
                <SearchIcon />
              </ListItemIcon>
              <ListItemText primary="Saved Searches" />
            </ListItem>
            <ListItem onClick={() => window.location.href = '/notifications'} sx={{ cursor: 'pointer' }}>
              <ListItemIcon>
                <NotificationsIcon />
              </ListItemIcon>
              <ListItemText primary="Notifications" />
            </ListItem>
            <ListItem onClick={() => window.location.href = '/profile'} sx={{ cursor: 'pointer' }}>
              <ListItemIcon>
                <PersonIcon />
              </ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItem>
            <ListItem onClick={logout} sx={{ cursor: 'pointer' }}>
              <ListItemText primary="Logout" />
            </ListItem>
          </>
        ) : (
          <ListItem onClick={() => window.location.href = '/login'} sx={{ cursor: 'pointer' }}>
            <ListItemIcon>
              <PersonIcon />
            </ListItemIcon>
            <ListItemText primary="Login" />
          </ListItem>
        )}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="sticky" sx={{ 
        bgcolor: 'white', 
        color: 'text.primary', 
        boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(0,0,0,0.1)'
      }}>
        <Toolbar>
          {/* Mobile menu button */}
          {isMobile && (
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={() => setMobileOpen(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          {/* Logo */}
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: isMobile ? 0 : 1,
              fontWeight: 'bold',
              color: theme.palette.primary.main,
              cursor: 'pointer',
              mr: 2,
            }}
            onClick={() => window.location.href = '/'}
          >
            Kerko
          </Typography>

          {/* Desktop navigation */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 1, mr: 2 }}>
              {categories.map((category) => (
                <Button
                  key={category.id}
                  color="inherit"
                  onClick={() => handleCategoryClick(category.id)}
                  sx={{ 
                    textTransform: 'none',
                    '&:hover': { bgcolor: 'grey.100' }
                  }}
                >
                  {category.icon} {translate(category.name, category.name)}
                </Button>
              ))}
              <Button
                color="inherit"
                onClick={() => window.location.href = '/market-heatmap'}
                sx={{ 
                  textTransform: 'none',
                  '&:hover': { bgcolor: 'grey.100' }
                }}
              >
                🗺️ {translate('Market Map', 'Market Map')}
              </Button>
              <Button
                color="inherit"
                onClick={() => window.location.href = '/personalization'}
                sx={{ 
                  textTransform: 'none',
                  '&:hover': { bgcolor: 'grey.100' }
                }}
              >
                🎯 {translate('Personalization', 'Personalization')}
              </Button>
              <Button
                color="inherit"
                onClick={() => window.location.href = '/image-search'}
                sx={{ 
                  textTransform: 'none',
                  '&:hover': { bgcolor: 'grey.100' }
                }}
              >
                📸 {translate('Image Search', 'Image Search')}
              </Button>
              <Button
                color="inherit"
                onClick={() => window.location.href = '/analytics'}
                sx={{ 
                  textTransform: 'none',
                  '&:hover': { bgcolor: 'grey.100' }
                }}
              >
                📊 {translate('Analytics', 'Analytics')}
              </Button>
            </Box>
          )}

          {/* Advanced Search */}
          <Box sx={{ 
            marginLeft: 'auto', 
            marginRight: 1, 
            width: isMobile ? '100%' : 400, 
            maxWidth: 500 
          }}>
            <AISearch />
          </Box>

          {/* Language selector */}
          <LanguageSelector />

          {/* Location selector */}
          <IconButton
            color="inherit"
            onClick={(e) => setLocationAnchor(e.currentTarget)}
            sx={{ mr: 1 }}
          >
            <LocationIcon />
          </IconButton>

          {/* User menu */}
          {isAuthenticated ? (
            <>
              <IconButton
                color="inherit"
                onClick={() => window.location.href = '/favorites'}
                sx={{ mr: 1 }}
              >
                <Badge badgeContent={0} color="error">
                  <FavoriteIcon />
                </Badge>
              </IconButton>
              
              <IconButton
                color="inherit"
                onClick={() => window.location.href = '/notifications'}
                sx={{ mr: 1 }}
              >
                <Badge badgeContent={0} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>

              <IconButton
                onClick={(e) => setUserMenuAnchor(e.currentTarget)}
                sx={{ ml: 1 }}
              >
                <Avatar sx={{ width: 32, height: 32, bgcolor: theme.palette.primary.main }}>
                  {user?.name?.charAt(0) || 'U'}
                </Avatar>
              </IconButton>
            </>
          ) : (
            <Button
              color="primary"
              variant="contained"
              onClick={() => window.location.href = '/login'}
              sx={{ 
                ml: 1,
                borderRadius: 2,
                px: 3,
                py: 1,
                fontWeight: 600,
                textTransform: 'none',
                boxShadow: '0 2px 8px rgba(25, 118, 210, 0.3)',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(25, 118, 210, 0.4)',
                  transform: 'translateY(-1px)',
                },
                transition: 'all 0.2s ease-in-out',
              }}
            >
              Login
            </Button>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      >
        {drawer}
      </Drawer>


      {/* Location menu */}
      <Menu
        anchorEl={locationAnchor}
        open={Boolean(locationAnchor)}
        onClose={() => setLocationAnchor(null)}
      >
        {countries.map((country) => (
          <MenuItem key={country.code} onClick={() => setLocationAnchor(null)}>
            {country.flag} {country.name}
          </MenuItem>
        ))}
      </Menu>

      {/* User menu */}
      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={() => setUserMenuAnchor(null)}
      >
        <MenuItem onClick={() => { setUserMenuAnchor(null); window.location.href = '/profile'; }}>
          Profile
        </MenuItem>
        <MenuItem onClick={() => { setUserMenuAnchor(null); window.location.href = '/my-listings'; }}>
          My Listings
        </MenuItem>
        <MenuItem onClick={() => { setUserMenuAnchor(null); window.location.href = '/favorites'; }}>
          Favorites
        </MenuItem>
        <MenuItem onClick={() => { setUserMenuAnchor(null); window.location.href = '/messages'; }}>
          Messages
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => { setUserMenuAnchor(null); logout(); }}>
          Logout
        </MenuItem>
      </Menu>
    </>
  );
};

export default Navbar;
