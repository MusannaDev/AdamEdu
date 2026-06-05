import React, { useEffect } from 'react';
import { useState, SyntheticEvent } from "react";
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import Tabs from '@mui/material/Tabs';
import LocationOnIcon from "@mui/icons-material/LocationOn"
import { Container, Box, Stack } from "@mui/material";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setPausedOrders, setProcessOrders, setFinishedOrders } from "./slice";
import { Order, OrderInquiry } from '../../../lib/types/order';
import { OrderStatus } from '../../../lib/enums/order.enum';
import OrderService from '../../services/OrderService';
import useGlobals from '../../hooks/useGlobal';
import { useHistory } from 'react-router-dom';
import "../../../css/order.css"
import { serverApi } from '../../../lib/config';
import { MemberType } from '../../../lib/enums/member.enum';


/* REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setPausedOrders: (data: Order[]) => dispatch (setPausedOrders(data)),
  setProcessOrders: (data: Order[]) => dispatch(setProcessOrders(data)),
  setFinishedOrders: (data: Order[]) => dispatch(setFinishedOrders(data)),
});

 export default function OrdersPage() {
  const { setPausedOrders, setProcessOrders, setFinishedOrders } = actionDispatch(useDispatch());
  const history = useHistory();
  const { authMember, orderBuilder } = useGlobals();
  const [value, setValue] = useState("1");
  const [orderInquiry] = useState<OrderInquiry>({
    page: 1,
    limit: 5,
    orderStatus: OrderStatus.PAUSE,
  });
  

  useEffect(() => {
    const order = new OrderService();
    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PAUSE })
      .then((data) => setPausedOrders(data))
      .catch(() => undefined);

      order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PROCESS })
      .then((data) => setProcessOrders(data))
      .catch(() => undefined);

      order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.FINISH })
      .then((data) => setFinishedOrders(data))
      .catch(() => undefined);
  }, [orderInquiry, orderBuilder, setPausedOrders, setProcessOrders, setFinishedOrders])

  /* HANDLAERS */
  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  if(!authMember) history.push("/");
  return(
    <div className="orders-page">
      <Container className="order-container">
        <Stack className="order-left">
          <TabContext value={value}>
            <Box className="order-nav-frame">
              <Box sx={{borderBottom: 1, borderColor: "divider"}}>
                <Tabs 
                  value={value}
                  onChange={handleChange}
                  aria-label="basic tabs example"
                  className='table-list'
                >
                  <Tab label="PAUSED ORDERS" value={"1"} />
                  <Tab label="PROCESS ORDERS" value={"2"} />
                  <Tab label="FINISHED ORDERS" value={"3"} />
                </Tabs>
              </Box>
            </Box>
            <Stack className="order-main-content">
              <PausedOrders setValue={setValue} />
              <ProcessOrders setValue={setValue} />
              <FinishedOrders />
            </Stack>
          </TabContext>
        </Stack>

        <Stack className="order-right">
          <Stack className="order-info-box">
            <Box className="member-box">
              <div className="order-user-img">
                <img 
                  src={authMember?.memberImage 
                        ? `${serverApi}/${authMember.memberImage}`
                        : "/icons/default-user.svg" }
                  className="order-user-avatar" 
                  alt={authMember?.memberNick || "Member"}
                />
              </div>

              <div className="order-user-icon-box">
                <img 
                  src={
                    authMember?.memberType === MemberType.ADMIN 
                    ? "/icons/admin.svg"
                    : "/icons/user-badge.svg"
                  } 
                  className="order-user-prof-img" 
                  alt={authMember?.memberType || "Member type"}
                />
              </div>
              <span className="order-user-name">{authMember?.memberNick}</span>
              <span className="order-user-prof">{authMember?.memberType}</span>
            </Box>
            <Box className="liner"></Box>
            <Box className="order-user-address">
              <div style={{display: "flex"}}>
                <LocationOnIcon />
                <span>{authMember?.memberAddress 
                    ? authMember.memberAddress 
                    : "Do not exist"}</span>
              </div>
            </Box>
          </Stack>

          <Stack className="order-payment-box">
            <Box className="order-payment-info">
              <div className="payment-details payment-first">
                <span>Card number: 5243 4090 2002 7495</span>
              </div>
              <div className="payment-cvv">
                <div>07/24</div>
                <div>CVV: 010</div>
              </div>
              <div className="payment-details">
                <span>Justin Robertson</span>
              </div>
            </Box>
            <Box className={"payment-card-icons"}>
              <div>
                <img src="/icons/western-card.svg" alt="" />
              </div>
              <div>
                <img src="/icons/master-card.svg" alt="" />
              </div>
              <div>
                <img src="/icons/paypal-card.svg" alt="" />
              </div>
              <div>
                <img src="/icons/visa-card.svg" alt="" />
              </div>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
