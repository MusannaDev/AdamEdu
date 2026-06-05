import { Box, Button, Container, ListItemIcon, Menu, MenuItem, Stack, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import Basket from "./Basket";
import { CartItem } from "../../../lib/types/search";
import useGlobals from "../../hooks/useGlobal";
import { Logout } from "@mui/icons-material";
import { serverApi } from "../../../lib/config";
import "../../../css/navbar.css"

interface OtherNavbarProps {
  cartItems:  CartItem[];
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

export default function OtherNavbar(props: OtherNavbarProps) {
  const { 
    cartItems, 
    onAdd, 
    onRemove, 
    onDelete, 
    onDeleteAll, 
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    hanldeCloseLogout,
    handleLogoutRequest,  
  } = props;
  const { authMember } = useGlobals();
  
  return (
    <div className="other-navbar">
      <Container className="navbar-container">
        <Stack className="menu">
          <Box className="logo">
            <NavLink to="/">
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
          
          <Stack className="links">
            <Box className="hover-line">
              <NavLink to="/" className="nav-link" activeClassName="underline">
                Home
              </NavLink>
            </Box>
            
            <Box className="hover-line">
              <NavLink to="/courses" className="nav-link" activeClassName="underline">
                Courses
              </NavLink>
            </Box>
            
            <Box className="hover-line">
              <NavLink to="/events" className="nav-link" activeClassName="underline">
                Event
              </NavLink>
            </Box>
            
            {authMember ? (
              <Box className="hover-line">
                <NavLink className="nav-link" to="/orders" activeClassName="underline">
                  Orders
                </NavLink>
              </Box>
            ) : null}
            
            {authMember ? (
              <Box className="hover-line">
                <NavLink to="/member-page" className="nav-link" activeClassName="underline">
                  My Page
                </NavLink>
              </Box>
            ) : null}
            
            <Box className="hover-line">
              <NavLink to="/help" activeClassName="underline" className="nav-link">
                Help
              </NavLink>
            </Box>

            <Box className="hover-line">
              <NavLink to="/contact" className="nav-link" activeClassName="underline">
                Contact
              </NavLink>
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
                  sx={{
                    backgroundColor: 'var(--primary-color)',
                    border: '2px solid var(--primary-color)',
                    borderRadius: '10px',
                    padding: '8px 24px',
                    fontWeight: 700,
                    textTransform: 'none',
                    boxShadow: '0 4px 12px rgba(253, 183, 20, 0.3)',
                    '&:hover': {
                      backgroundColor: 'var(--primary-dark)',
                      borderColor: 'var(--primary-dark)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 16px rgba(253, 183, 20, 0.4)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Login
                </Button>
              </Box>
            ) : (
              <img 
                className="user-avatar" 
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
    </div>
  );
}
