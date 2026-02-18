import TabPanel from "@mui/lab/TabPanel"
import { Box, Stack } from "@mui/material";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveFinishedOrders, } from "./selector";
import { serverApi } from "../../../lib/config";
import { Course } from '../../../lib/types/course';
import { OrderItem } from "../../../lib/types/order";


/* REDUX SLICE & SELECTOR */

const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders })
);

export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);
  return(
    <TabPanel value={"3"}>
      <Stack>
        {finishedOrders?.map((order) => {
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
              </Box>
            </Box>
          )
        })}

        {!finishedOrders || (finishedOrders.length === 0 &&  (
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