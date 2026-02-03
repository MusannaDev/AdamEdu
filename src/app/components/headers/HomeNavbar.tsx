import React, { useState } from 'react';
import {
  Container,
  Box,
  Stack,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  IconButton,
  Link,
  Typography,
} from '@mui/material';
import {
  Phone,
  Email,
  Facebook,
  Twitter,
  LinkedIn,
  Search,
} from '@mui/icons-material';
import { Logout } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import '../../../css/hero.css';
import { CartItem } from '../../../lib/types/search';
import Basket from './Basket';
import useGlobals from '../../hooks/useGlobal';
import { serverApi } from '../../../lib/config';
import {
  ArrowForward as ArrowForwardIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';

interface HeroSectionProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  hanldeCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

export default function HeroSection(props: HeroSectionProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    setSignupOpen,
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    hanldeCloseLogout,
    handleLogoutRequest,
  } = props;
  const { authMember } = useGlobals();
  const [currentSlide, setCurrentSlide] = useState(0);
  
    const handlePrevSlide = () => {
      setCurrentSlide((prev) => (prev === 0 ? 0 : prev - 1));
    };
  
    const handleNextSlide = () => {
      setCurrentSlide((prev) => (prev === 2 ? 2 : prev + 1));
    };

  return (
    <Box>
      {/* Top Bar */}
      <Box className="top-bar">
        <Container>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={3}>
              <Link href="tel:+821073205355" className="top-bar-link">
                <Phone fontSize="small" />
                <Typography variant="body2">+821073205355</Typography>
              </Link>
              <Link href="juraevotabek2002@gmail.com" className="top-bar-link">
                <Email fontSize="small" />
                <Typography variant="body2">juraevotabek2002@gmail.com</Typography>
              </Link>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="body2" className="follow-us-text">
                Follow Us
              </Typography>
              <IconButton size="small" className="social-icon">
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton size="small" className="social-icon">
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton size="small" className="social-icon">
                <LinkedIn fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Navigation Bar */}
      <Box className="navbar">
        <Container>
          <Stack direction="row" justifyContent="space-between" alignItems="center" className="navbar-content">
            <Box className="logo">
              <NavLink to={'/'}>
                <img className="brand-logo" src="/img/adam-edu-logo2.png" alt="LearaPress" />
              </NavLink>
              <Box className="logo-text">
                <Typography variant="h4" className="logo-title">
                  Adam Global
                </Typography>
                <Typography variant="h5" className="logo-subtitle">
                  Education Center
                </Typography>
              </Box>
            </Box>

            <Stack direction="row" spacing={3} className="nav-menu">
              <NavLink to={'/'} className="nav-link" activeClassName="active">
                Home
              </NavLink>
              <NavLink to={'/research'} className="nav-link">
                Research
              </NavLink>
              <NavLink to={'/course'} className="nav-link">
                Course
              </NavLink>
              <NavLink to={'/event'} className="nav-link">
                Event
              </NavLink>
              <NavLink to={'/page'} className="nav-link">
                Page
              </NavLink>
              <NavLink to={'/blog'} className="nav-link">
                Blog
              </NavLink>
              <NavLink to={'/contact'} className="nav-link">
                Contact
              </NavLink>
              <IconButton className="search-icon-btn">
                <Search />
              </IconButton>
            </Stack>

            <Box className="nav-right">
              <Basket
                cartItems={cartItems}
                onAdd={onAdd}
                onRemove={onRemove}
                onDelete={onDelete}
                onDeleteAll={onDeleteAll}
              />

              {!authMember ? (
                <Button variant="contained" className="apply-now-btn">
                  Apply Now
                </Button>
              ) : (
                <img
                  className="user-avatar"
                  src={
                    authMember?.memberImage
                      ? `${serverApi}/${authMember?.memberImage}`
                      : '/icons/default-user.svg'
                  }
                  alt="user"
                  onClick={handleLogoutClick}
                />
              )}

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={hanldeCloseLogout}
                onClick={hanldeCloseLogout}
              >
                <MenuItem onClick={handleLogoutRequest}>
                  <ListItemIcon>
                    <Logout fontSize="small" />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* Hero Section */}
      {/* <Box className="hero-section">
        <Container>
          <Stack direction="row" alignItems="center" className="hero-content">
            <Box className="hero-text">
              <Typography variant="h1" className="hero-title">
                We Are Right Person For Your Educations Teaching
              </Typography>
              <Typography variant="h3" className="hero-description">
                Welcome to AdamEdu Educational Platform 
               <br /> Modern and Versatile Learning Platform
              </Typography>
              <Stack direction="row" spacing={2} className="hero-buttons">
                <Button
                  variant="contained"
                  className="hero-btn-learn"
                  endIcon={<ArrowForward />}
                  onClick={() => setLoginOpen(true)}
                >
                  Learn More
                </Button>
                <Button
                  variant="contained"
                  className="hero-btn-contact"
                  endIcon={<ArrowForward />}
                  onClick={() => setSignupOpen(true)}
                >
                  Contact Us
                </Button>
              </Stack>
            </Box>
          </Stack>
        </Container>
      </Box> */}
      <Box className="hero-section">
        <Box className="hero-overlay" />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box className="hero-content">
            <h1 className="hero-title">
              We Are Right Person For Your Educations Teaching
            </h1>
            <p className="hero-description">
              Empowering learners worldwide with quality education and innovative teaching methods. 
              Join thousands of students who have transformed their careers through our expert-led courses.
            </p>
            <Box className="hero-buttons">
              <button className="hero-btn-primary">
                Learn More
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </button>
              <button className="hero-btn-secondary">
                Contact Us
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </button>
            </Box>
          </Box>
        </Container>
  
        {/* Slider Navigation Arrows */}
        <IconButton
          onClick={handlePrevSlide}
          className="hero-nav-arrow hero-nav-arrow-left"
        >
          <ArrowBackIcon />
        </IconButton>
        <IconButton
          onClick={handleNextSlide}
          className="hero-nav-arrow hero-nav-arrow-right"
        >
          <ArrowForwardIcon />
        </IconButton>
      </Box>
    </Box>
  );
}