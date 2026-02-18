
import { OrderStatus } from "../enums/order.enum";
import { Course } from "./course";
import { Product } from "./product";

export interface OrderItem {
  itemQuantity: number;
  itemPrice: number;
  orderId: string;
  courseId: string;
  productId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  _id: string;
  orderTotal: number;
  orderDelivery: number;
  orderStatus: string;
  memberId: string;
  createdAt: Date;
  updatedAt: Date;
  /* From Aggregation */
  orderItems: OrderItem[];
  courseData: Course[];
  productData: Product[];
}

export interface OrderItemInput {
  itemQuantity: number;
  itemPrice: number;
  productId: string;
  courseId: string;
  orderId?: string;
}

export interface OrderInquiry {
  page: number;
  limit: number;
  orderStatus: OrderStatus;
}

export interface OrderUpdateInput {
  orderId: string;
  orderStatus: OrderStatus;
}