import React from "react";
import { Box, Button, Stack, Typography, Divider } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import CancelIcon from "@mui/icons-material/Cancel";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import { Messages, serverApi } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import useGlobals from "../../hooks/useGlobal";
import OrderService from "../../services/OrderService";
import "../../../css/basket.css"

interface BasketProps {
  cartItems:  CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function Basket(props: BasketProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const history = useHistory();

  const itemsPrice = cartItems.reduce(
    (a: number, c: CartItem) => a + c.quantity*c.price,
    0
  );

  const shippingCost = itemsPrice < 100 ? 5 : 0;
  const totalPrice = (itemsPrice + shippingCost).toFixed(1)

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  /** HANDLERS **/
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const proceedOrderHandler = async () => {
    try{
      handleClose();
      if(!authMember) throw new Error(Messages.error2);

      const order = new OrderService();
      await order.createOrder(cartItems);

      onDeleteAll();
      // REFRESH CONTEXT
      history.push("/orders")

      setOrderBuilder(new Date());
    } catch(err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  }

  return (
    <Box className={"hover-line"}>
      <IconButton
        aria-label="cart"
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        className="basket-icon-btn"
      >
        <Badge badgeContent={cartItems.length} color="primary" className="basket-badge">
          <ShoppingCartIcon sx={{ fontSize: 28, color: '#667eea' }} />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: "visible",
            filter: "drop-shadow(0px 4px 20px rgba(102, 126, 234, 0.25))",
            mt: 1.5,
            borderRadius: '16px',
            minWidth: '420px',
            maxWidth: '480px',
            "& .MuiAvatar-root": {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
            "&:before": {
              content: '""',
              display: "block",
              position: "absolute",
              top: 0,
              right: 14,
              width: 12,
              height: 12,
              bgcolor: "background.paper",
              transform: "translateY(-50%) rotate(45deg)",
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Stack className="basket-frame">
          {/* HEADER */}
          <Box className="basket-header">
            {cartItems.length === 0 ? (
              <Typography variant="h6" className="basket-title">
                Shopping Cart
              </Typography>
            ) : (
              <Stack 
                direction="row" 
                alignItems="center" 
                justifyContent="space-between"
                sx={{ width: '100%' }}
              >
                <Stack direction="row" alignItems="center" gap={1}>
                  <ShoppingCartIcon sx={{ color: '#667eea' }} />
                  <Typography variant="h6" className="basket-title">
                    Cart ({cartItems.length} items)
                  </Typography>
                </Stack>
                <IconButton
                  onClick={() => onDeleteAll()}
                  size="small"
                  className="clear-all-btn"
                  sx={{
                    color: '#ff6b6b',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    }
                  }}
                >
                  <DeleteForeverIcon />
                </IconButton>
              </Stack>
            )}
          </Box>

          <Divider />

          {/* ITEMS LIST */}
          <Box className="basket-items-wrapper">
            {cartItems.length === 0 ? (
              <Box className="empty-basket">
                <img 
                  src="/icons/empty-cart.svg" 
                  alt="Empty cart" 
                  style={{ width: 120, height: 120, opacity: 0.5 }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
                  Your cart is empty
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Add some courses to get started!
                </Typography>
              </Box>
            ) : (
              <Box className="basket-items-scroll">
                {cartItems.map((item: CartItem) => {
                  const imagePath = `${serverApi}/${item.image}`;
                  return(
                    <Box className="basket-item-card" key={item._id}>
                      <Box className="item-image-wrapper">
                        <img src={imagePath} className="item-image" alt={item.name} />
                        <IconButton
                          className="item-delete-btn"
                          size="small"
                          onClick={() => onDelete(item)}
                          sx={{
                            position: 'absolute',
                            top: -8,
                            right: -8,
                            backgroundColor: 'white',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                            '&:hover': {
                              backgroundColor: '#fff5f5',
                              color: '#ff6b6b',
                            }
                          }}
                        >
                          <CancelIcon fontSize="small" />
                        </IconButton>
                      </Box>

                      <Box className="item-details">
                        <Typography variant="subtitle1" className="item-name">
                          {item.name}
                        </Typography>
                        <Typography variant="h6" className="item-price" color="primary">
                          ${item.price}
                        </Typography>

                        <Box className="item-quantity-control">
                          <IconButton 
                            onClick={() => onRemove(item)} 
                            size="small"
                            className="quantity-btn"
                            disabled={item.quantity <= 1}
                          >
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          
                          <Typography className="quantity-display">
                            {item.quantity}
                          </Typography>
                          
                          <IconButton 
                            onClick={() => onAdd(item)} 
                            size="small"
                            className="quantity-btn"
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Box>

                        <Typography variant="body2" className="item-subtotal">
                          Subtotal: <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            )}
          </Box>

          {/* FOOTER - TOTAL & ORDER BUTTON */}
          {cartItems.length !== 0 && (
            <>
              <Divider />
              <Box className="basket-footer">
                <Stack spacing={1.5} className="price-breakdown">
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Subtotal:
                    </Typography>
                    <Typography variant="body2" fontWeight={500}>
                      ${itemsPrice.toFixed(2)}
                    </Typography>
                  </Stack>
                  
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Shipping:
                    </Typography>
                    <Typography 
                      variant="body2" 
                      fontWeight={500}
                      color={shippingCost === 0 ? 'success.main' : 'inherit'}
                    >
                      {shippingCost === 0 ? 'FREE' : `$${shippingCost}`}
                    </Typography>
                  </Stack>

                  <Divider />

                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" fontWeight={700}>
                      Total:
                    </Typography>
                    <Typography variant="h5" fontWeight={700} color="primary">
                      ${totalPrice}
                    </Typography>
                  </Stack>
                </Stack>

                <Button 
                  onClick={proceedOrderHandler} 
                  variant="contained"
                  fullWidth
                  size="large"
                  className="order-btn"
                  startIcon={<ShoppingCartIcon />}
                  sx={{
                    mt: 2,
                    py: 1.5,
                    borderRadius: '12px',
                    textTransform: 'none',
                    fontSize: '16px',
                    fontWeight: 600,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                    '&:hover': {
                      boxShadow: '0 6px 20px rgba(102, 126, 234, 0.5)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Proceed to Checkout
                </Button>
              </Box>
            </>
          )}
        </Stack>
      </Menu>
    </Box>
  );
}