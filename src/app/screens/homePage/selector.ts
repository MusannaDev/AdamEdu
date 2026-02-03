import { createSelector } from "reselect";
import { AppRootState, HomePageState } from "../../../lib/types/screen";

const selectHomePage = (state: AppRootState) => state.homePage;

export const retrievePopularDishes = createSelector(
  selectHomePage, 
  (HomePage: HomePageState) => HomePage.popularDishes
);

export const retrieveNewDishes = createSelector(
  selectHomePage, 
  (HomePage: HomePageState) => HomePage.newDishes
);

export const retrieveTopUsers = createSelector(
  selectHomePage, 
  (HomePage: HomePageState) => HomePage.topUsers
);

export const retrievePopularCourses = createSelector(
  selectHomePage, 
  (HomePage: HomePageState) => HomePage.popularCourses
);

