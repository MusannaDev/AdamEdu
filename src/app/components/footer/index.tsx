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
  Link,
} from '@mui/material';
import {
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

const quickLinks = [
  { name: 'About Us', path: '/help' },
  { name: 'Courses', path: '/courses' },
  { name: 'Events', path: '/events' },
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
    <Box component="footer" className="footer">
      <Container maxWidth="lg">    
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>

          {/* About Section */}
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' } }}>
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <img className="footer-brand-logo" src="/img/adam-edu-logo2.png" alt="AdamEdu" />
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ fontFamily: 'Poppins', fontWeight: 700, lineHeight: 1, color: 'white' }}
                  >
                    AdamEdu
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: '#999', fontSize: '0.7rem', fontFamily: 'Inter' }}
                  >
                    Education Center
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" className="footer-about-text">
                Empowering learners worldwide with quality education and innovative teaching methods. Join us on your journey to success.
              </Typography>
            </Box>

            {/* Social Icons */}
            <Box className="footer-socials">
              <IconButton size="small"><FacebookIcon sx={{ fontSize: 18 }} /></IconButton>
              <IconButton size="small"><TwitterIcon sx={{ fontSize: 18 }} /></IconButton>
              <IconButton size="small"><LinkedInIcon sx={{ fontSize: 18 }} /></IconButton>
              <IconButton size="small"><InstagramIcon sx={{ fontSize: 18 }} /></IconButton>
              <IconButton size="small"><WhatsAppIcon sx={{ fontSize: 18 }} /></IconButton>
            </Box>
          </Box>

          {/* Quick Links */}
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 18%' } }}>
            <Typography variant="h6" className="footer-title">Quick Links</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {quickLinks.map((link) => (
                <Link key={link.name} href={link.path} className="footer-link">
                  {link.name}
                </Link>
              ))}
            </Box>
          </Box>

          {/* Popular Courses */}
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' } }}>
            <Typography variant="h6" className="footer-title">Popular Courses</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {popularCourses.map((course) => (
                <Link key={course} href="#" className="footer-link">
                  {course}
                </Link>
              ))}
            </Box>
          </Box>

          {/* Contact & Newsletter */}
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 30%' } }}>
            <Typography variant="h6" className="footer-title">Contact Info</Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
              <Box className="footer-contact-item">
                <PhoneIcon />
                <Typography variant="body2">+821073205355</Typography>
              </Box>
              <Box className="footer-contact-item">
                <EmailIcon />
                <Typography variant="body2">juraevotabek2002@gmail.com</Typography>
              </Box>
              <Box className="footer-contact-item">
                <LocationOnIcon />
                <Typography variant="body2">
                  서울특별시 강동구 진황도로27나길 11-6, 101
                </Typography>
              </Box>
            </Box>

            <Typography variant="h6" className="footer-title">Newsletter</Typography>
            <Box className="footer-newsletter" sx={{ display: 'flex' }}>
              <TextField
                placeholder="Your email"
                variant="outlined"
                size="small"
                sx={{ flex: 1 }}
              />
              <Button variant="contained">
                <SendIcon sx={{ fontSize: 20 }} />
              </Button>
            </Box>
          </Box>

        </Box>

        <Divider className="footer-divider" />

        {/* Bottom Bar */}
        <Box className="footer-bottom">
          <Typography className="footer-bottom-text">
            © {new Date().getFullYear()} AdamEdu. All rights reserved.
          </Typography>
          <Box className="footer-bottom-links">
            <Link href="/terms" className="footer-bottom-link">Terms of Service</Link>
            <Link href="/privacy" className="footer-bottom-link">Privacy Policy</Link>
          </Box>
        </Box>

      </Container>
    </Box>
  );
}
