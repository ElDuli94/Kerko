import React, { useState } from 'react';
import {
  Box,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Typography,
  LinearProgress,
  Chip,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Language as LanguageIcon,
  Translate as TranslateIcon,
  AutoAwesome as AIIcon,
  Check as CheckIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useTranslation } from '../contexts/TranslationContext';
import { useGamification } from '../contexts/GamificationContext';

const LanguageSelector: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { 
    currentLanguage, 
    supportedLanguages, 
    isTranslating, 
    translationProgress,
    autoTranslate,
    setLanguage, 
    translatePage, 
    setAutoTranslate,
    getCurrentLanguage 
  } = useTranslation();
  const { addPoints } = useGamification();
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isTranslatingPage, setIsTranslatingPage] = useState(false);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = async (languageCode: string) => {
    if (languageCode === currentLanguage) {
      handleClose();
      return;
    }

    setLanguage(languageCode);
    addPoints(5, `Changed language to ${getCurrentLanguage().name}`);
    
    // If auto-translate is enabled, translate the page
    if (autoTranslate && languageCode !== 'en') {
      setIsTranslatingPage(true);
      try {
        await translatePage();
        addPoints(10, 'Used AI translation');
      } catch (error) {
        console.error('Translation failed:', error);
      } finally {
        setIsTranslatingPage(false);
      }
    }
    
    handleClose();
  };

  const handleManualTranslate = async () => {
    if (currentLanguage === 'en') {
      return;
    }

    setIsTranslatingPage(true);
    try {
      await translatePage();
      addPoints(10, 'Used manual AI translation');
    } catch (error) {
      console.error('Translation failed:', error);
    } finally {
      setIsTranslatingPage(false);
    }
  };

  const currentLang = getCurrentLanguage();

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      {/* Translation Progress */}
      {isTranslating && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 1 }}>
          <AIIcon color="primary" fontSize="small" />
          <Box sx={{ width: 100 }}>
            <LinearProgress 
              variant="determinate" 
              value={translationProgress} 
              sx={{ height: 4, borderRadius: 2 }}
            />
          </Box>
          <Typography variant="caption" color="text.secondary">
            {translationProgress}%
          </Typography>
        </Box>
      )}

      {/* Manual Translate Button */}
      {currentLanguage !== 'en' && !isTranslating && (
        <Tooltip title="AI Translate Page">
          <IconButton
            size="small"
            onClick={handleManualTranslate}
            disabled={isTranslatingPage}
            sx={{ 
              color: 'primary.main',
              '&:hover': { bgcolor: 'primary.light', color: 'white' }
            }}
          >
            <TranslateIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}

      {/* Language Selector */}
      <Button
        variant="outlined"
        size={isMobile ? 'small' : 'medium'}
        startIcon={<LanguageIcon />}
        onClick={handleClick}
        sx={{
          textTransform: 'none',
          borderRadius: 2,
          px: 2,
          py: 0.5,
          borderColor: 'divider',
          '&:hover': {
            borderColor: 'primary.main',
            bgcolor: 'primary.light',
            color: 'white',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ fontSize: '1.2rem' }}>
            {currentLang.flag}
          </Typography>
          {!isMobile && (
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {currentLang.nativeName}
            </Typography>
          )}
          {autoTranslate && currentLanguage !== 'en' && (
            <AIIcon fontSize="small" color="primary" />
          )}
        </Box>
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 200,
            borderRadius: 2,
            boxShadow: theme.shadows[8],
            border: `1px solid ${theme.palette.divider}`,
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {/* Auto-translate Toggle */}
        <Box sx={{ px: 2, py: 1, borderBottom: `1px solid ${theme.palette.divider}` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <AIIcon fontSize="small" color="primary" />
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                AI Auto-Translate
              </Typography>
            </Box>
            <Chip
              label={autoTranslate ? 'ON' : 'OFF'}
              size="small"
              color={autoTranslate ? 'primary' : 'default'}
              variant={autoTranslate ? 'filled' : 'outlined'}
              onClick={() => setAutoTranslate(!autoTranslate)}
              sx={{ cursor: 'pointer' }}
            />
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
            Automatically translate page when changing language
          </Typography>
        </Box>

        {/* Language Options */}
        {supportedLanguages.map((language) => (
          <MenuItem
            key={language.code}
            onClick={() => handleLanguageChange(language.code)}
            selected={language.code === currentLanguage}
            sx={{
              py: 1.5,
              px: 2,
              '&:hover': {
                bgcolor: 'primary.light',
                color: 'white',
                '& .MuiListItemIcon-root': {
                  color: 'white',
                },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <Typography variant="h6">{language.flag}</Typography>
            </ListItemIcon>
            <ListItemText
              primary={language.nativeName}
              secondary={language.name}
              primaryTypographyProps={{
                fontWeight: language.code === currentLanguage ? 600 : 400,
              }}
            />
            {language.code === currentLanguage && (
              <CheckIcon color="primary" fontSize="small" />
            )}
            {autoTranslate && language.code !== 'en' && language.code !== currentLanguage && (
              <AIIcon fontSize="small" color="action" />
            )}
          </MenuItem>
        ))}

        {/* Translation Info */}
        <Box sx={{ px: 2, py: 1, borderTop: `1px solid ${theme.palette.divider}` }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AIIcon fontSize="small" />
            Powered by AI Translation
          </Typography>
        </Box>
      </Menu>
    </Box>
  );
};

export default LanguageSelector;


