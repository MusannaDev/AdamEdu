import React from 'react';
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
} from '@mui/icons-material';
import { Logout } from '@mui/icons-material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { NavLink } from 'react-router-dom';
import '../../../css/hero.css';
import { CartItem } from '../../../lib/types/search';
import Basket from './Basket';
import useGlobals from '../../hooks/useGlobal';
import { serverApi } from '../../../lib/config';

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

  return (
    <Box className="hero-wrapper-new">
      {/* Top Bar */}
      <Box className="top-bar-new">
        <Container maxWidth="xl">
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={3}>
              <Link href="tel:+821073205355" className="top-bar-link-new">
                <Phone fontSize="small" />
                <Typography variant="body2" color='black'>+82 107 320 5355</Typography>
              </Link>
              <Link href="juraevotabek2002@gmail.com" className="top-bar-link-new">
                <Email fontSize="small"/>
                <Typography variant="body2" color='black'>juraevotabek2002@gmail.com</Typography>
              </Link>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center">
              <IconButton size="small" className="social-icon-new">
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton size="small" className="social-icon-new">
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton size="small" className="social-icon-new">
                <LinkedIn fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Navigation Bar */}
      <Box className="navbar-new">
        <Container maxWidth="xl">
          <Stack className="menu-new" display="flex" flexDirection="row" justifyContent="space-between" alignItems="center">
            <Box className="logo-new">
              <NavLink to="/">
                <img className="brand-logo-new" src="/img/adam-edu-logo2.png" alt="AdamEdu" />
              </NavLink>
              <Box className="logo-text-new">
                <Typography variant="h4" className="logo-title-new">
                  Adam Global
                </Typography>
                <Typography variant="h6" className="logo-subtitle-new">
                  Education Center
                </Typography>
              </Box>
            </Box>
            
            <Stack className="links-new" display="flex" flexDirection="row" justifyContent="space-between" alignItems="center">
              <Box className="hover-line-new">
                <NavLink to="/" className="nav-link-new" activeClassName="underline-new">Home</NavLink>
              </Box>
              
              <Box className="hover-line-new">
                <NavLink to="/courses" className="nav-link-new" activeClassName="underline-new">Courses</NavLink>
              </Box>
              
              <Box className="hover-line-new">
                <NavLink to="/events" className="nav-link-new" activeClassName="underline-new">Event</NavLink>
              </Box>

              {authMember ? (
                <Box className="hover-line-new">
                  <NavLink className="nav-link-new" to="/orders" activeClassName="underline-new">Orders</NavLink>
                </Box>
              ) : null}
              
              {authMember ? (
                <Box className="hover-line-new">
                  <NavLink to="/member-page" className="nav-link-new" activeClassName="underline-new">My Page</NavLink>
                </Box>
              ) : null}
              
              <Box className="hover-line-new">
                <NavLink to="/help" activeClassName="underline-new" className="nav-link-new">Help</NavLink>
              </Box>

              <Box className="hover-line-new">
                <NavLink to="/contact" className="nav-link-new" activeClassName="underline-new">Contact</NavLink>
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
                    className="login-button-new" 
                    onClick={() => setLoginOpen(true)}
                    sx={{
                      backgroundColor: 'var(--primary-color)',
                      border: '2px solid var(--primary-color)',
                      borderRadius: '10px',
                      padding: '8px 24px',
                      fontWeight: 700,
                      textTransform: 'none',
                      '&:hover': {
                        backgroundColor: 'var(--primary-dark)',
                        borderColor: 'var(--primary-dark)',
                      }
                    }}
                  >
                    Login
                  </Button>
                </Box>
              ) : (
                <img 
                  className="user-avatar-new" 
                  src={authMember?.memberImage ? `${serverApi}/${authMember?.memberImage}` : "/icons/default-user.svg"}
                  alt="default-user"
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
                    borderRadius: '12px',
                    border: '2px solid var(--primary-color)',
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
                <MenuItem 
                  onClick={handleLogoutRequest}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'var(--primary-lighter)',
                    }
                  }}
                >
                  <ListItemIcon>
                    <Logout fontSize="small" style={{ color: 'var(--primary-color)' }} />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Hero Section */}
      <Box className="hero-section-new">
        <Box className="hero-overlay-new" />
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
          <Box className="hero-content-new">
            <h1 className="hero-title-new">
              We Are Right Person For Your Educations Teaching
            </h1>
            <Typography className="hero-description-new" variant='h4' sx={{marginBottom: '30px'}}>
              Empowering learners worldwide with quality education and innovative teaching methods. 
              Join thousands of students who have transformed their careers through our expert-led courses
            </Typography>
            <Box className="hero-buttons-new">
              <Button 
                variant="contained"
                onClick={() => setSignupOpen(true)}
                className="hero-btn-primary-new"
                sx={{
                  backgroundColor: 'var(--primary-color)',
                  color: '#000000',
                  padding: '14px 32px',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: 700,
                  textTransform: 'none',
                  border: '2px solid var(--primary-color)',
                  boxShadow: '0 6px 20px rgba(253, 183, 20, 0.4)',
                  '&:hover': {
                    backgroundColor: 'var(--primary-dark)',
                    borderColor: 'var(--primary-dark)',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 8px 28px rgba(253, 183, 20, 0.5)',
                  },
                  transition: 'all 0.3s ease',
                }}
                endIcon={<ArrowForwardIcon />}
              >
                Learn More
              </Button>
              <Button 
                variant="outlined"
                className="hero-btn-secondary-new"
                sx={{
                  backgroundColor: 'transparent',
                  color: 'var(--primary-color)',
                  border: '2px solid var(--primary-color)',
                  padding: '14px 32px',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: 700,
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: 'var(--primary-color)',
                    color: '#000000',
                    borderColor: 'var(--primary-color)',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 8px 28px rgba(253, 183, 20, 0.5)',
                  },
                  transition: 'all 0.3s ease',
                }}
                endIcon={<ArrowForwardIcon />}
              >
                Contact Us
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
