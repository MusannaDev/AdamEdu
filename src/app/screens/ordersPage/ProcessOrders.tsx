import TabPanel from "@mui/lab/TabPanel"
import { Box, Button, Stack } from "@mui/material";
import moment from "moment";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import {  retrieveProcessOrders, } from "./selector";
import { Messages, serverApi } from "../../../lib/config";
import { OrderItem, OrderUpdateInput } from "../../../lib/types/order";
import useGlobals from "../../hooks/useGlobal";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { T } from "../../../lib/types/common";
import OrderService from "../../services/OrderService";
import { Course } from '../../../lib/types/course';

const processOrdersRetriever = createSelector(
  retrieveProcessOrders,
  (processOrders) => ({ processOrders })
);

interface ProcessOrdersProps {
  setValue: (input: string) => void;
}


export default function ProcessOrders(props: ProcessOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { processOrders } = useSelector(processOrdersRetriever);

  /* HANDLERS */
  
  const finishOrderHandler = async (e: T) => {
      try{
        if(!authMember) throw new Error(Messages.error2);
        // Payment Process
        
        const orderId = e.target.value;
        const input: OrderUpdateInput = {
          orderId: orderId,
          orderStatus: OrderStatus.FINISH,
        };
  
        const confirmation = window.confirm("Have you received your order");
        if (confirmation) {
          const order = new OrderService();
          await order.updateOrder(input);
          setValue("3");
          setOrderBuilder(new Date());
        }
      } catch(err) {
        console.log(err);
        sweetErrorHandling(err).then();
      }
    } 
  return(
    <TabPanel value={"2"}>
          <Stack>
            {processOrders?.map((order) => {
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
                        <p className="data-compl">
                          {moment().format("YY-MM-DD HH:mm")}
                        </p>
                        <Button 
                          value={order._id}
                          className="verify-button"
                          variant="contained"
                          onClick={finishOrderHandler}
                        >Verify to Fulfil</Button>
                    </Box>
                  </Box>
                </Box>
              )
            })}
    
            {!processOrders || (processOrders.length === 0 &&  (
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