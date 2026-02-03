/**
 * Footer Component - Academic Modernism Design
 * Professional footer with multiple sections
 * Features: About, Quick Links, Contact Info, Newsletter, Social Media
 */

import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  IconButton,
  Divider,
} from '@mui/material';
import {
  MenuBook as MenuBookIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationOnIcon,
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  LinkedIn as LinkedInIcon,
  WhatsApp as WhatsAppIcon,
  Instagram as InstagramIcon,
  Send as SendIcon,
} from '@mui/icons-material';
import { Link } from '@mui/material';

const quickLinks = [
  { name: 'About Us', path: '/about' },
  { name: 'Courses', path: '/course' },
  { name: 'Events', path: '/event' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
  { name: 'Privacy Policy', path: '/privacy' },
];

const popularCourses = [
  'Web Development',
  'Graphics Design',
  'Digital Marketing',
  'SEO Optimization',
  'Mobile Development',
  'Data Science',
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#1a1a1a',
        color: 'white',
        pt: 8,
        pb: 3,
        mt: 8,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {/* About Section */}
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' } }}>
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <img className="brand-logo" src="/img/adam-edu-logo2.png" alt="LearaPress" />
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: 'Poppins',
                      fontWeight: 700,
                      lineHeight: 1,
                      color: 'white',
                    }}
                  >
                    AdamEdu
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#999',
                      fontSize: '0.7rem',
                      fontFamily: 'Inter',
                    }}
                  >
                    Education Center
                  </Typography>
                </Box>
              </Box>
              <Typography
                variant="body2"
                sx={{
                  color: '#ccc',
                  lineHeight: 1.7,
                  fontFamily: 'Inter',
                  fontSize: '0.9rem',
                }}
              >
                Empowering learners worldwide with quality education and innovative teaching methods. Join us on your journey to success.
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              <IconButton
                size="small"
                sx={{
                  bgcolor: '#2a2a2a',
                  color: '#FDB714',
                  '&:hover': { bgcolor: '#FDB714', color: '#1a1a1a' },
                }}
              >
                <FacebookIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                size="small"
                sx={{
                  bgcolor: '#2a2a2a',
                  color: '#FDB714',
                  '&:hover': { bgcolor: '#FDB714', color: '#1a1a1a' },
                }}
              >
                <TwitterIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                size="small"
                sx={{
                  bgcolor: '#2a2a2a',
                  color: '#FDB714',
                  '&:hover': { bgcolor: '#FDB714', color: '#1a1a1a' },
                }}
              >
                <LinkedInIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                size="small"
                sx={{
                  bgcolor: '#2a2a2a',
                  color: '#FDB714',
                  '&:hover': { bgcolor: '#FDB714', color: '#1a1a1a' },
                }}
              >
                <InstagramIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                size="small"
                sx={{
                  bgcolor: '#2a2a2a',
                  color: '#FDB714',
                  '&:hover': { bgcolor: '#FDB714', color: '#1a1a1a' },
                }}
              >
                <WhatsAppIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>
          </Box>

          {/* Quick Links */}
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 18%' } }}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 600,
                mb: 2,
                fontSize: '1.1rem',
                color: 'white',
              }}
            >
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  style={{ textDecoration: 'none' }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#ccc',
                      fontFamily: 'Inter',
                      fontSize: '0.9rem',
                      '&:hover': {
                        color: '#FDB714',
                        cursor: 'pointer',
                      },
                      transition: 'color 0.3s',
                    }}
                  >
                    {link.name}
                  </Typography>
                </Link>
              ))}
            </Box>
          </Box>

          {/* Popular Courses */}
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' } }}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 600,
                mb: 2,
                fontSize: '1.1rem',
                color: 'white',
              }}
            >
              Popular Courses
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {popularCourses.map((course) => (
                <Typography
                  key={course}
                  variant="body2"
                  sx={{
                    color: '#ccc',
                    fontFamily: 'Inter',
                    fontSize: '0.9rem',
                    '&:hover': {
                      color: '#FDB714',
                      cursor: 'pointer',
                    },
                    transition: 'color 0.3s',
                  }}
                >
                  {course}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Contact & Newsletter */}
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 30%' } }}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 600,
                mb: 2,
                fontSize: '1.1rem',
                color: 'white',
              }}
            >
              Contact Info
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PhoneIcon sx={{ color: '#FDB714', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: '#ccc', fontFamily: 'Inter', fontSize: '0.9rem' }}>
                  +821073205355
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <EmailIcon sx={{ color: '#FDB714', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: '#ccc', fontFamily: 'Inter', fontSize: '0.9rem' }}>
                  juraevotabek2002@gmail.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <LocationOnIcon sx={{ color: '#FDB714', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: '#ccc', fontFamily: 'Inter', fontSize: '0.9rem' }}>
                  서울특별시 강동구 진황도로27나길 11-6, 101
                </Typography>
              </Box>
            </Box>

            <Typography
              variant="h6"
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 600,
                mb: 2,
                fontSize: '1rem',
                color: 'white',
              }}
            >
              Newsletter
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                placeholder="Your email"
                variant="outlined"
                size="small"
                sx={{
                  flex: 1,
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#2a2a2a',
                    color: 'white',
                    fontFamily: 'Inter',
                    '& fieldset': {
                      borderColor: '#3a3a3a',
                    },
                    '&:hover fieldset': {
                      borderColor: '#FDB714',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#FDB714',
                    },
                  },
                  '& .MuiOutlinedInput-input': {
                    fontSize: '0.9rem',
                  },
                }}
              />
              <Button
                variant="contained"
                sx={{
                  bgcolor: '#FDB714',
                  color: '#1a1a1a',
                  minWidth: 'auto',
                  px: 2,
                  '&:hover': {
                    bgcolor: '#E5A512',
                  },
                }}
              >
                <SendIcon sx={{ fontSize: 20 }} />
              </Button>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 4, borderColor: '#3a3a3a' }} />

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: '#999',
              fontFamily: 'Inter',
              fontSize: '0.85rem',
            }}
          >
            © {new Date().getFullYear()} AdamEdu. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link href="/terms" style={{ textDecoration: 'none' }}>
              <Typography
                variant="body2"
                sx={{
                  color: '#999',
                  fontFamily: 'Inter',
                  fontSize: '0.85rem',
                  '&:hover': { color: '#FDB714' },
                }}
              >
                Terms of Service
              </Typography>
            </Link>
            <Link href="/privacy" style={{ textDecoration: 'none' }}>
              <Typography
                variant="body2"
                sx={{
                  color: '#999',
                  fontFamily: 'Inter',
                  fontSize: '0.85rem',
                  '&:hover': { color: '#FDB714' },
                }}
              >
                Privacy Policy
              </Typography>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
