import React from 'react';
import { Stack, } from "@mui/joy";
import { Box, Button } from '@mui/material';
import TabPanel from "@mui/lab/TabPanel"
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrievePausedOrders, } from "./selector";
import { Messages, serverApi } from "../../../lib/config";
import { Order, OrderItem, OrderUpdateInput } from '../../../lib/types/order';
import { Course } from '../../../lib/types/course';
import { Product } from '../../../lib/types/product';
import { T } from '../../../lib/types/common';
import { sweetErrorHandling } from '../../../lib/sweetAlert';
import { OrderStatus } from '../../../lib/enums/order.enum';
import useGlobals from '../../hooks/useGlobal';
import OrderService from '../../services/OrderService';


/* REDUX SLICE & SELECTOR */

const pausedOrdersRetriever = createSelector(
  retrievePausedOrders,
  (pausedOrders) => ({ pausedOrders })
);

interface PausedOrdersProps {
  setValue: (input: string) => void;
}

export default function PausedOrders(props: PausedOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { pausedOrders } = useSelector(pausedOrdersRetriever);

  /* HANDLERS */

  const deleteOrderHandler = async (e: T) => {
    try{
      if(!authMember) throw new Error(Messages.error2)
      const orderId = e.target.value;
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.DELETE,
      };

      const confirmation = window.confirm("Do you want to delete the order");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        /* ORDER REBUILD */
        setOrderBuilder(new Date());
      }
    } catch(err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  }

  const processOrderHandler = async (e: T) => {
    try{
      if(!authMember) throw new Error(Messages.error2);
      // Payment Process

      const orderId = e.target.value;
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.PROCESS,
      };

      const confirmation = window.confirm("Do you want to proceed with payment");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setValue("2");
        setOrderBuilder(new Date());
      }
    } catch(err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  }


  return(
    <TabPanel value={"1"}>
      <Stack>
        {pausedOrders?.map((order: Order) => {
          return(
            <Box key={order._id} className={"order-main-box"}>
              <Box className={"order-box-scroll"}>
                {order?.orderItems?.map((item: OrderItem) => {
                  // Null check va array check
                  if (!order.courseData || !Array.isArray(order.courseData)) {
                    console.log("courseData mavjud emas yoki array emas:", order);
                    return null;
                  }
                  
                  // courseId yoki productId bo'lishi mumkin
                  const itemId = item.courseId || item.productId;
                  
                  if (!itemId) {
                    console.log("Item ID topilmadi:", item);
                    return null;
                  }
                  
                  const course: Course | undefined = order.courseData.find(
                    (ele: Course) => ele && ele._id === itemId
                  );
                  
                  if (!course) {
                    console.log("Course topilmadi, ID:", itemId);
                    return null;
                  }
                  
                  if (!course.courseImages || !course.courseImages[0]) {
                    console.log("Course images mavjud emas:", course);
                    return null;
                  }
                  
                  const imagePath = `${serverApi}/${course.courseImages[0]}`
                  
                  return(
                    <Box key={itemId} className={"orders-name-price"}>
                      <img
                        src={imagePath}
                        className={"order-dish-img"} 
                        alt={course.courseName || 'Course'}
                      />
                      <p className={"title-dish"}>{course.courseName}</p>
                      <Box className={"price-box"}>
                        <p>${item.itemPrice}</p>
                        <img src={"/icons/close.svg"} alt="x" />
                        <p>{item.itemQuantity}</p>
                        <img src={"/icons/pause.svg"} alt="=" />
                        <p style={{ marginLeft: "15px" }}>${item.itemQuantity * item.itemPrice}</p>
                      </Box>
                    </Box>
                  );
                })}
              </Box>

              <Box className="total-price-box"> 
                <Box className="box-total">
                  <p 
                  style={{fontWeight: "600"}}
                  >Course price</p>
                  <p>${order.orderTotal - order.orderDelivery}</p>
                  <img src="/icons/plus.svg" alt="+" />
                  <p 
                    style={{fontWeight: "600"}}
                  >Delivery cost</p>
                  <p>${order.orderDelivery}</p>
                  <img src="/icons/pause.svg" alt="=" />
                  <p>Total</p>
                  <p>${order.orderTotal}</p>
                </Box>
                        
                <Box className="buttons">
                    <Button 
                      value={order._id}
                      className="cancel-button" 
                      variant='contained' 
                      color='secondary'
                      onClick={deleteOrderHandler}
                    >Cancel</Button>
                    <Button 
                      value={order._id}
                      className="pay-button" 
                      variant='contained'
                      onClick={processOrderHandler}
                    >Payment</Button>
                </Box>
              </Box>
            </Box>
          )
        })}

        {!pausedOrders || (pausedOrders.length === 0 &&  (
          <Box display={"flex"} flexDirection={"row"} justifyContent={"center"}>
            <img 
              src="/icons/noimage-list.svg" 
              style={{ width: 300, height: 300}} 
              alt="No orders"
            />
          </Box>
        ))}
      </Stack>
    </TabPanel>
  )
}