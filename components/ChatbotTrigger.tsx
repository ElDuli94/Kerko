import React, { useState } from 'react';
import {
  Fab,
  Badge,
  Tooltip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  SmartToy as BotIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import AIChatbot from './AIChatbot';

interface ChatbotTriggerProps {
  initialMessage?: string;
  showBadge?: boolean;
  badgeContent?: number;
}

const ChatbotTrigger: React.FC<ChatbotTriggerProps> = ({
  initialMessage,
  showBadge = false,
  badgeContent = 0,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Tooltip title="AI Assistant - Get help with buying, selling, and more" placement="left">
        <Fab
          color="primary"
          onClick={handleOpen}
          sx={{
            position: 'fixed',
            bottom: isMobile ? 20 : 30,
            right: isMobile ? 20 : 30,
            zIndex: 1000,
            width: 60,
            height: 60,
            boxShadow: theme.shadows[8],
            '&:hover': {
              boxShadow: theme.shadows[12],
              transform: 'scale(1.05)',
            },
            transition: 'all 0.3s ease-in-out',
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          }}
        >
          {showBadge ? (
            <Badge badgeContent={badgeContent} color="error">
              <BotIcon sx={{ fontSize: 28 }} />
            </Badge>
          ) : (
            <BotIcon sx={{ fontSize: 28 }} />
          )}
        </Fab>
      </Tooltip>

      <AIChatbot
        open={open}
        onClose={handleClose}
        initialMessage={initialMessage}
      />
    </>
  );
};

export default ChatbotTrigger;


