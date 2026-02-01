import { createSelector } from "reselect";
import { AppRootState, OrdersPageState } from "../../../lib/types/screen";

const selectOrdersPage = (state: AppRootState) => state.ordersPage;

export const retrievePausedOrders = createSelector(
  selectOrdersPage, 
  (ProductsPage: OrdersPageState) => ProductsPage.pausedOrders
);

export const retrieveProcessOrders = createSelector(
  selectOrdersPage, 
  (ProductsPage: OrdersPageState) => ProductsPage.processOrders
);

export const retrieveFinishedOrders = createSelector(
  selectOrdersPage,
  (ProductsPage: OrdersPageState) => ProductsPage.finishedOrders
);