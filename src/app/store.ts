import { configureStore, ThunkAction, Action, Middleware } from "@reduxjs/toolkit";
import HomePageReducers from "./screens/homePage/slice";
import { createLogger } from "redux-logger";
import ProductsPageReducers from "./screens/productsPage/slice";
import OrdersPageReducers from "./screens/ordersPage/slice";
import CoursesPageReducers from "./screens/coursesPage/slice";

const logger = createLogger() as Middleware;

export const store = configureStore({
  middleware: (getDefaultMiddleware) => {
    const middleware = getDefaultMiddleware();
    return process.env.NODE_ENV === "development"
      ? middleware.concat(logger)
      : middleware;
  },
  reducer: {
    homePage: HomePageReducers,
    productsPage: ProductsPageReducers,
    ordersPage: OrdersPageReducers,
    coursesPage: CoursesPageReducers,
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
