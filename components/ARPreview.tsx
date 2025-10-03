import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Button,
  IconButton,
  Dialog,
  DialogContent,
  DialogActions,
  Typography,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  ViewInAr as ARIcon,
  Close as CloseIcon,
  CameraAlt as CameraIcon,
  RotateLeft as RotateIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  Fullscreen as FullscreenIcon,
} from '@mui/icons-material';

interface ARPreviewProps {
  item: {
    id: string;
    title: string;
    category: string;
    images?: string[];
    specifications?: any;
  };
  onClose?: () => void;
}

const ARPreview: React.FC<ARPreviewProps> = ({ item, onClose }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [arSupported, setArSupported] = useState(false);
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Check for AR support
    if (typeof window !== 'undefined') {
      const hasWebXR = 'xr' in navigator;
      const hasWebGL = !!document.createElement('canvas').getContext('webgl');
      setArSupported(hasWebXR || hasWebGL);
    }
  }, []);

  const handleOpenAR = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate AR initialization
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real implementation, this would:
      // 1. Initialize WebXR or WebGL
      // 2. Load 3D model of the item
      // 3. Start camera feed
      // 4. Overlay 3D model on camera feed
      
      setIsOpen(true);
      setIsLoading(false);
    } catch (err) {
      setError('Failed to initialize AR preview. Please try again.');
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) onClose();
  };

  const handleScaleChange = (delta: number) => {
    setScale(prev => Math.max(0.5, Math.min(3, prev + delta)));
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const getARInstructions = () => {
    switch (item.category) {
      case 'cars':
        return 'Point your camera at a flat surface to place the car. You can walk around it to see all angles.';
      case 'furniture':
        return 'Point your camera at the floor to place the furniture. Make sure you have enough space.';
      case 'real-estate':
        return 'Use AR to visualize the property layout and dimensions in your space.';
      case 'motorcycles':
        return 'Place the motorcycle on a flat surface to see how it looks in your space.';
      case 'boats':
        return 'Visualize the boat size and features in your environment.';
      default:
        return 'Point your camera at a flat surface to place the item in your space.';
    }
  };

  const getARFeatures = () => {
    const features = [];
    
    if (item.category === 'cars') {
      features.push('360° view', 'Size comparison', 'Color options', 'Interior view');
    } else if (item.category === 'furniture') {
      features.push('Room placement', 'Size visualization', 'Color matching', 'Style preview');
    } else if (item.category === 'real-estate') {
      features.push('Floor plan overlay', 'Room dimensions', 'Furniture placement', 'Lighting simulation');
    } else if (item.category === 'motorcycles') {
      features.push('Size comparison', 'Color options', 'Accessory preview', 'Riding position');
    } else if (item.category === 'boats') {
      features.push('Size visualization', 'Deck layout', 'Interior preview', 'Water simulation');
    }
    
    return features;
  };

  if (!arSupported) {
    return (
      <Alert severity="warning" sx={{ mb: 2 }}>
        AR preview is not supported on this device. Please use a mobile device with AR capabilities.
      </Alert>
    );
  }

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<ARIcon />}
        onClick={handleOpenAR}
        disabled={isLoading}
        sx={{
          borderRadius: 2,
          textTransform: 'none',
          borderColor: 'primary.main',
          color: 'primary.main',
          '&:hover': {
            borderColor: 'primary.dark',
            bgcolor: 'primary.50',
          },
        }}
      >
        {isLoading ? 'Loading AR...' : 'View in AR'}
      </Button>

      <Dialog
        open={isOpen}
        onClose={handleClose}
        maxWidth="lg"
        fullWidth
        fullScreen={isMobile}
        sx={{
          '& .MuiDialog-paper': {
            bgcolor: 'black',
            color: 'white',
          },
        }}
      >
        <DialogContent sx={{ p: 0, position: 'relative', height: isMobile ? '100vh' : '80vh' }}>
          {/* AR Viewport */}
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: '100%',
              bgcolor: 'black',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {/* Camera Feed Placeholder */}
            <Box
              sx={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(45deg, #1a1a1a 25%, #2a2a2a 25%, #2a2a2a 50%, #1a1a1a 50%, #1a1a1a 75%, #2a2a2a 75%)',
                backgroundSize: '20px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {/* 3D Model Placeholder */}
              <Box
                sx={{
                  width: 200 * scale,
                  height: 200 * scale,
                  bgcolor: 'primary.main',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `rotate(${rotation}deg)`,
                  transition: 'all 0.3s ease',
                  boxShadow: '0 0 20px rgba(25, 118, 210, 0.5)',
                  position: 'relative',
                }}
              >
                <Typography variant="h4" sx={{ color: 'white', fontWeight: 'bold' }}>
                  {item.title}
                </Typography>
                
                {/* AR Overlay Information */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -40,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    bgcolor: 'rgba(0, 0, 0, 0.8)',
                    color: 'white',
                    px: 2,
                    py: 1,
                    borderRadius: 1,
                    fontSize: '0.8rem',
                  }}
                >
                  {item.category} • Scale: {scale.toFixed(1)}x
                </Box>
              </Box>

              {/* AR Instructions */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 20,
                  left: 20,
                  right: 20,
                  bgcolor: 'rgba(0, 0, 0, 0.8)',
                  color: 'white',
                  p: 2,
                  borderRadius: 2,
                  textAlign: 'center',
                }}
              >
                <Typography variant="body2">
                  {getARInstructions()}
                </Typography>
              </Box>
            </Box>

            {/* AR Controls */}
            <Box
              sx={{
                position: 'absolute',
                top: 20,
                right: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}
            >
              <IconButton
                onClick={() => handleScaleChange(0.1)}
                sx={{ bgcolor: 'rgba(0, 0, 0, 0.5)', color: 'white' }}
              >
                <ZoomInIcon />
              </IconButton>
              <IconButton
                onClick={() => handleScaleChange(-0.1)}
                sx={{ bgcolor: 'rgba(0, 0, 0, 0.5)', color: 'white' }}
              >
                <ZoomOutIcon />
              </IconButton>
              <IconButton
                onClick={handleRotate}
                sx={{ bgcolor: 'rgba(0, 0, 0, 0.5)', color: 'white' }}
              >
                <RotateIcon />
              </IconButton>
            </Box>

            {/* Close Button */}
            <IconButton
              onClick={handleClose}
              sx={{
                position: 'absolute',
                top: 20,
                left: 20,
                bgcolor: 'rgba(0, 0, 0, 0.5)',
                color: 'white',
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogContent>

        <DialogActions sx={{ bgcolor: 'grey.900', p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1 }}>
            <Typography variant="body2" color="white">
              AR Features: {getARFeatures().join(' • ')}
            </Typography>
          </Box>
          <Button onClick={handleClose} color="primary" variant="contained">
            Close AR
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ARPreview;


