import { Course } from "./course";
import { Member } from "./member";
import { Order } from "./order";
import { Product } from "./product";

/* REACT APP STATE */

export interface AppRootState {
  homePage: HomePageState;
  productsPage: ProductsPageState;
  ordersPage: OrdersPageState;
  coursesPage: CoursesPageState;
}

/* HOMEPAGE */
export interface HomePageState {
  popularDishes: Product[];
  newDishes: Product[];
  topUsers: Member[];
  popularCourses: Course[];
}

/* PRODUCTS PAGE */
export interface ProductsPageState {
  restaurant: Member | null;
  chosenProduct: Product | null;
  products: Product[];
  
}
/* ORDERS PAGE */
export interface OrdersPageState {
  pausedOrders: Order[];
  processOrders: Order[];
  finishedOrders: Order[];
}

export interface CoursesPageState {
  courses: Course[];
}
