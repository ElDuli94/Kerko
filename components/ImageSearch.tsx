import React, { useState, useRef, useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Chip,
  Grid,
  Paper,
  LinearProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  useMediaQuery,
  Tooltip,
} from '@mui/material';
import {
  CameraAlt as CameraIcon,
  Upload as UploadIcon,
  Search as SearchIcon,
  Close as CloseIcon,
  Refresh as RefreshIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Image as ImageIcon,
  Visibility as VisibilityIcon,
  Favorite as FavoriteIcon,
  Share as ShareIcon,
} from '@mui/icons-material';
import { useGamification } from '../contexts/GamificationContext';
import { useSearch } from '../contexts/SearchContext';

interface ImageSearchResult {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  price: number;
  currency: string;
  location: string;
  similarity: number;
  confidence: number;
}

interface ImageSearchProps {
  open: boolean;
  onClose: () => void;
  onResults?: (results: ImageSearchResult[]) => void;
}

const ImageSearch: React.FC<ImageSearchProps> = ({ open, onClose, onResults }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { addPoints, updateStats } = useGamification();
  const { updateFilters } = useSearch();
  
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [searchResults, setSearchResults] = useState<ImageSearchResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [analysisStep, setAnalysisStep] = useState<string>('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Mock image recognition results
  const mockResults: ImageSearchResult[] = [
    {
      id: '1',
      title: 'BMW X5 2020 - Excellent Condition',
      description: 'Beautiful BMW X5 in perfect condition. Low mileage, full service history.',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400',
      category: 'cars',
      price: 45000,
      currency: 'EUR',
      location: 'Belgrade',
      similarity: 0.95,
      confidence: 0.92,
    },
    {
      id: '2',
      title: 'BMW X3 2019 - Well Maintained',
      description: 'Great BMW X3 with excellent maintenance records. Ready to drive.',
      image: 'https://images.unsplash.com/photo-1549317336-206569e8475c?w=400',
      category: 'cars',
      price: 38000,
      currency: 'EUR',
      location: 'Zagreb',
      similarity: 0.87,
      confidence: 0.89,
    },
    {
      id: '3',
      title: 'BMW 3 Series 2021 - Like New',
      description: 'Almost new BMW 3 Series with premium features and low mileage.',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400',
      category: 'cars',
      price: 42000,
      currency: 'EUR',
      location: 'Sarajevo',
      similarity: 0.82,
      confidence: 0.85,
    },
  ];

  const handleImageSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file');
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('Image file is too large. Please select an image smaller than 10MB');
        return;
      }

      setSelectedImage(file);
      setError(null);
      
      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  }, []);

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
  }, []);

  const handleDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        setSelectedImage(file);
        setError(null);
        
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
      } else {
        setError('Please drop a valid image file');
      }
    }
  }, []);

  const handleSearch = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setAnalysisProgress(0);
    setSearchResults([]);
    setError(null);

    // Simulate AI image recognition process
    const steps = [
      'Uploading image...',
      'Analyzing image content...',
      'Extracting features...',
      'Comparing with database...',
      'Generating results...',
    ];

    for (let i = 0; i < steps.length; i++) {
      setAnalysisStep(steps[i]);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAnalysisProgress(((i + 1) / steps.length) * 100);
    }

    // Simulate results
    const results = mockResults.map(result => ({
      ...result,
      similarity: Math.random() * 0.3 + 0.7, // 0.7-1.0
      confidence: Math.random() * 0.2 + 0.8, // 0.8-1.0
    }));

    setSearchResults(results);
    setIsAnalyzing(false);
    
    // Gamification
    addPoints(15, 'Used image search');
    updateStats({ searchesPerformed: 1 });

    // Callback with results
    if (onResults) {
      onResults(results);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setSearchResults([]);
    setError(null);
    setAnalysisProgress(0);
    setAnalysisStep('');
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleResultClick = (result: ImageSearchResult) => {
    updateFilters({ 
      searchQuery: result.title,
      category: result.category,
      location: result.location 
    });
    window.location.href = `/${result.category}/${result.id}`;
  };

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 0.9) return 'success';
    if (similarity >= 0.8) return 'warning';
    return 'error';
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'success';
    if (confidence >= 0.8) return 'warning';
    return 'error';
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          height: isMobile ? '100vh' : '90vh',
          maxHeight: isMobile ? '100vh' : '90vh',
          borderRadius: isMobile ? 0 : 2,
        },
      }}
    >
      <DialogTitle sx={{ 
        bgcolor: theme.palette.primary.main, 
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <CameraIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Image Search
          </Typography>
        </Box>
        <IconButton onClick={onClose} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Grid container spacing={3}>
          {/* Upload Section */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Upload Image
                </Typography>
                
                {!selectedImage ? (
                  <Box
                    sx={{
                      border: `2px dashed ${theme.palette.primary.main}`,
                      borderRadius: 2,
                      p: 4,
                      textAlign: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        bgcolor: 'primary.50',
                        borderColor: theme.palette.primary.dark,
                      },
                    }}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <UploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h6" gutterBottom>
                      Drop image here or click to upload
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Supports JPG, PNG, GIF up to 10MB
                    </Typography>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      style={{ display: 'none' }}
                    />
                  </Box>
                ) : (
                  <Box>
                    <Box sx={{ position: 'relative', mb: 2 }}>
                      <img
                        src={previewUrl!}
                        alt="Selected"
                        style={{
                          width: '100%',
                          height: 200,
                          objectFit: 'cover',
                          borderRadius: 8,
                        }}
                      />
                      <IconButton
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          bgcolor: 'rgba(0,0,0,0.5)',
                          color: 'white',
                          '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
                        }}
                        onClick={handleClear}
                      >
                        <CloseIcon />
                      </IconButton>
                    </Box>
                    
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={handleSearch}
                      disabled={isAnalyzing}
                      startIcon={<SearchIcon />}
                      sx={{ mb: 2 }}
                    >
                      {isAnalyzing ? 'Analyzing...' : 'Search Similar Items'}
                    </Button>
                    
                    {isAnalyzing && (
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {analysisStep}
                        </Typography>
                        <LinearProgress variant="determinate" value={analysisProgress} />
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                          {Math.round(analysisProgress)}% complete
                        </Typography>
                      </Box>
                    )}
                  </Box>
                )}

                {error && (
                  <Alert severity="error" sx={{ mt: 2 }}>
                    {error}
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Results Section */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Search Results
                </Typography>
                
                {searchResults.length > 0 ? (
                  <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
                    {searchResults.map((result) => (
                      <Paper
                        key={result.id}
                        sx={{
                          p: 2,
                          mb: 2,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            bgcolor: 'primary.50',
                            transform: 'translateY(-2px)',
                            boxShadow: theme.shadows[4],
                          },
                        }}
                        onClick={() => handleResultClick(result)}
                      >
                        <Grid container spacing={2}>
                          <Grid size={{ xs: 4 }}>
                            <img
                              src={result.image}
                              alt={result.title}
                              style={{
                                width: '100%',
                                height: 80,
                                objectFit: 'cover',
                                borderRadius: 4,
                              }}
                            />
                          </Grid>
                          <Grid size={{ xs: 8 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                              {result.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                              {result.description}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                              <Chip
                                label={`${(result.similarity * 100).toFixed(0)}% similar`}
                                size="small"
                                color={getSimilarityColor(result.similarity) as any}
                                variant="outlined"
                              />
                              <Chip
                                label={`${(result.confidence * 100).toFixed(0)}% confidence`}
                                size="small"
                                color={getConfidenceColor(result.confidence) as any}
                                variant="outlined"
                              />
                            </Box>
                            <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                              {result.price.toLocaleString()} {result.currency}
                            </Typography>
                          </Grid>
                        </Grid>
                      </Paper>
                    ))}
                  </Box>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <ImageIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="body2" color="text.secondary">
                      Upload an image to find similar items
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tips Section */}
        <Card sx={{ mt: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Tips for Better Results
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ mb: 1 }}>📸</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Use clear, well-lit photos
                  </Typography>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ mb: 1 }}>🎯</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Focus on the main subject
                  </Typography>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ mb: 1 }}>🔍</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avoid cluttered backgrounds
                  </Typography>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ mb: 1 }}>⚡</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Higher resolution works better
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
};

export default ImageSearch;


