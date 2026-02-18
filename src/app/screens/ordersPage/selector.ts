import { createSelector } from "reselect";
import { AppRootState, OrdersPageState } from "../../../lib/types/screen";

const selectOrdersPage = (state: AppRootState) => state.ordersPage;

export const retrievePausedOrders = createSelector(
  selectOrdersPage, 
  (CoursesPage: OrdersPageState) => CoursesPage.pausedOrders
);

export const retrieveProcessOrders = createSelector(
  selectOrdersPage, 
  (CoursesPage: OrdersPageState) => CoursesPage.processOrders
);

export const retrieveFinishedOrders = createSelector(
  selectOrdersPage,
  (CoursesPage: OrdersPageState) => CoursesPage.finishedOrders
);