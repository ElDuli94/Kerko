import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Divider,
  IconButton,
  useTheme,
} from '@mui/material';
import {
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  LinkedIn as LinkedInIcon,
  YouTube as YouTubeIcon,
} from '@mui/icons-material';

const Footer: React.FC = () => {
  const theme = useTheme();

  const footerSections = [
    {
      title: 'Categories',
      links: [
        { text: 'Marketplace', href: '/marketplace' },
        { text: 'Cars', href: '/cars' },
        { text: 'Motorcycles', href: '/motorcycles' },
        { text: 'Boats', href: '/boats' },
        { text: 'Real Estate', href: '/real-estate' },
        { text: 'Jobs', href: '/jobs' },
      ],
    },
    {
      title: 'For Users',
      links: [
        { text: 'How to sell', href: '/help/selling' },
        { text: 'How to buy', href: '/help/buying' },
        { text: 'Safety tips', href: '/help/safety' },
        { text: 'Payment methods', href: '/help/payment' },
        { text: 'Shipping info', href: '/help/shipping' },
      ],
    },
    {
      title: 'Support',
      links: [
        { text: 'Help Center', href: '/help' },
        { text: 'Contact Us', href: '/contact' },
        { text: 'Report a problem', href: '/report' },
        { text: 'Terms of Service', href: '/terms' },
        { text: 'Privacy Policy', href: '/privacy' },
      ],
    },
    {
      title: 'About',
      links: [
        { text: 'About Kerko', href: '/about' },
        { text: 'Careers', href: '/careers' },
        { text: 'Press', href: '/press' },
        { text: 'Blog', href: '/blog' },
        { text: 'Partners', href: '/partners' },
      ],
    },
  ];

  const countries = [
    { name: 'Serbia', flag: '🇷🇸', href: '/serbia' },
    { name: 'Croatia', flag: '🇭🇷', href: '/croatia' },
    { name: 'Bosnia', flag: '🇧🇦', href: '/bosnia' },
    { name: 'Albania', flag: '🇦🇱', href: '/albania' },
    { name: 'North Macedonia', flag: '🇲🇰', href: '/macedonia' },
    { name: 'Kosovo', flag: '🇽🇰', href: '/kosovo' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'grey.900',
        color: 'white',
        mt: 'auto',
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Main footer content */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Grid container spacing={4}>
              {footerSections.map((section) => (
                <Grid size={{ xs: 6, sm: 3 }} key={section.title}>
                  <Typography
                    variant="h6"
                    component="h3"
                    gutterBottom
                    sx={{ color: 'white', fontWeight: 'bold' }}
                  >
                    {section.title}
                  </Typography>
                  <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                    {section.links.map((link) => (
                      <Box component="li" key={link.text} sx={{ mb: 1 }}>
                        <Link
                          href={link.href}
                          color="inherit"
                          underline="hover"
                          sx={{
                            color: 'grey.300',
                            '&:hover': { color: 'white' },
                          }}
                        >
                          {link.text}
                        </Link>
                      </Box>
                    ))}
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Countries and social */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              variant="h6"
              component="h3"
              gutterBottom
              sx={{ color: 'white', fontWeight: 'bold' }}
            >
              Our Countries
            </Typography>
            <Box sx={{ mb: 3 }}>
              {countries.map((country) => (
                <Link
                  key={country.name}
                  href={country.href}
                  color="inherit"
                  underline="hover"
                  sx={{
                    display: 'inline-block',
                    mr: 2,
                    mb: 1,
                    color: 'grey.300',
                    '&:hover': { color: 'white' },
                  }}
                >
                  {country.flag} {country.name}
                </Link>
              ))}
            </Box>

            <Typography
              variant="h6"
              component="h3"
              gutterBottom
              sx={{ color: 'white', fontWeight: 'bold' }}
            >
              Follow Us
            </Typography>
            <Box>
              <IconButton
                color="inherit"
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'grey.300', '&:hover': { color: 'white' } }}
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                color="inherit"
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'grey.300', '&:hover': { color: 'white' } }}
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                color="inherit"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'grey.300', '&:hover': { color: 'white' } }}
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                color="inherit"
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'grey.300', '&:hover': { color: 'white' } }}
              >
                <LinkedInIcon />
              </IconButton>
              <IconButton
                color="inherit"
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'grey.300', '&:hover': { color: 'white' } }}
              >
                <YouTubeIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, bgcolor: 'grey.700' }} />

        {/* Bottom section */}
        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="body2" color="grey.400">
              © 2024 Kerko. All rights reserved. The Balkans' leading marketplace.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' }, gap: 2 }}>
              <Link
                href="/terms"
                color="inherit"
                underline="hover"
                sx={{ color: 'grey.400', fontSize: '0.875rem' }}
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                color="inherit"
                underline="hover"
                sx={{ color: 'grey.400', fontSize: '0.875rem' }}
              >
                Privacy
              </Link>
              <Link
                href="/cookies"
                color="inherit"
                underline="hover"
                sx={{ color: 'grey.400', fontSize: '0.875rem' }}
              >
                Cookies
              </Link>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;
