import { createSlice } from "@reduxjs/toolkit";
import { HomePageState } from "../../../lib/types/screen";

const initialState: HomePageState = {
    popularDishes: [],
    newDishes: [],
    topUsers: [],
    popularCourses: [],
};

const homePageSlice = createSlice({
  name: "homePage",
  initialState,
  reducers: {
    setPopularDishes: (state, action) => {
      state.popularDishes = action.payload;
    },
    setNewDishes: (state, action) => {
      state.newDishes = action.payload;
    },
    setTopUsers: (state, action) => {
      state.topUsers = action.payload;
    },
    setPopularCourses: (state, action) => {
      state.popularCourses = action.payload
    },
  }
});

export const {setPopularCourses, setPopularDishes, setNewDishes, setTopUsers} = 
  homePageSlice.actions;

const HomePageReducers = homePageSlice.reducer;
export default HomePageReducers;