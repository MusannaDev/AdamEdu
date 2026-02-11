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
import '../../../css/home.css';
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
          <Stack className="menu" display={"flex"} flexDirection={"row"} justifyContent={"space-between"} alignItems={"center"}>
            <Box className= {"logo"}>
              <NavLink to={"/"}>
                <img className="brand-logo" src="/img/adam-edu-logo2.png" alt="AdamEdu" />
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
            <Stack className="links" display={"flex"} flexDirection={"row"} justifyContent={"space-between"} alignItems={"center"}>
              <Box className={"hover-line"}>
                <NavLink to={"/"} className={"nav-link"} activeClassName={"underline"}>Home</NavLink>
              </Box>
              
              <Box className={"hover-line"}>
                <NavLink 
                  to={"/courses"} 
                  className={"nav-link"}
                  activeClassName={"underline"}
                >Courses</NavLink>
              </Box>
              <Box className={"hover-line"}>
                <NavLink 
                  to={"/events"} 
                  className={"nav-link"}
                  activeClassName={"underline"}
                >Event</NavLink>
              </Box>

              {authMember ? (
                <Box className={"hover-line"}>
                  <NavLink 
                    className={"nav-link"}
                    to={"/orders"} 
                    activeClassName={"underline"}
                  >Orders</NavLink>
                </Box>
              ) : null}
                {authMember ? (
                <Box className={"hover-line"}>
                  <NavLink 
                    to={"/member-page"} 
                    className={"nav-link"}
                    activeClassName={"underline"}
                  >My Page</NavLink>
                </Box>
              ) : null}
              <Box className={"hover-line"}>
                <NavLink to={"/help"} activeClassName={"underline"} className={"nav-link"}>Help</NavLink>
              </Box>

              <Box className={"hover-line"}>
                <NavLink 
                  to={"/contact"} 
                  className={"nav-link"}
                  activeClassName={"underline"}
                >Contact</NavLink>
              </Box>

              <Box className={"hover-line"}>
                <IconButton className="search-icon-btn">
                  <Search />
                </IconButton>
              </Box>


              {/* BASKET */}
    
              <Basket 
                cartItems={cartItems} 
                onAdd={onAdd}
                onRemove={onRemove}
                onDelete={onDelete}
                onDeleteAll={onDeleteAll}
              />
    
              {!authMember ? (
                <Box>
                  <Button 
                    variant="contained" 
                    className="login-button" 
                    onClick={() => setLoginOpen(true)}
                  >Login</Button>
                </Box>
              ) : (
                <img 
                  className="user-avatar" 
                  src={authMember?.memberImage ? `${serverApi}/${authMember?.memberImage}` : "/icons/default-user.svg" }
                  alt="default-user"
                  aria-haspopup={"true"}
                  onClick={handleLogoutClick}
                />
              )}
  
              <Menu 
                anchorEl={anchorEl}
                id="account-menu"
                open={Boolean(anchorEl)}
                onClose={hanldeCloseLogout}
                onClick={hanldeCloseLogout}
                PaperProps={{
                  elevation: 0,
                  sx: {
                    overflow: 'visible',
                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                    mt: 1.5,
                    '& .MuiAvatar-root': {
                      width: 32,
                      height: 32,
                      ml: -0.5,
                      mr: 1,
                    },
                    '&:before': {
                      content: '""',
                      display: 'block',
                      position: 'absolute',
                      top: 0,
                      right: 14,
                      width: 10,
                      height: 10,
                      bgcolor: 'background.paper',
                      transform: 'translateY(-50%) rotate(45deg)',
                      zIndex: 0,
                    },
                  },
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >
                <MenuItem onClick={handleLogoutRequest} >
                  <ListItemIcon>
                    <Logout fontSize="small" style={{ color: 'blue' }} />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
  
            </Stack>
            </Stack>
        </Container>
      </Box>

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
              <Button style={{ background: "#f9c411", color: '#000000', padding: "10px 10px"}}
                onClick={() => setSignupOpen(true)}
                className="hero-btn-primary">
                Learn More
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </Button>
              <Button 
                variant='contained'
                className="hero-btn-secondary" 
                style={{background: "none", color: '#f9c411', border: "2px solid #f9c411", padding: "10px 10px"}}>
                Contact Us
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </Button>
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