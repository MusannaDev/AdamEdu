import { configureStore, ThunkAction, Action, getDefaultMiddleware } from "@reduxjs/toolkit";
import HomePageReducers from "./screens/homePage/slice";
import reduxLogger from "redux-logger";
import ProductsPageReducers from "./screens/productsPage/slice";
import OrdersPageReducers from "./screens/ordersPage/slice";

export const store = configureStore({
  middleware: (getDefaultMiddleware) => 
  // @ts-ignore
    getDefaultMiddleware().concat(reduxLogger),
  reducer: {
    homePage: HomePageReducers,
    productsPage: ProductsPageReducers,
    ordersPage: OrdersPageReducers,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
