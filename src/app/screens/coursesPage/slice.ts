import { createSlice } from "@reduxjs/toolkit";
import { CoursesPageState, } from "../../../lib/types/screen";

const initialState: CoursesPageState = {
    courses: [],
};

const coursesPageSlice = createSlice({
  name: "productsPage",
  initialState,
  reducers: {
    setCourses: (state, action) => {
      state.courses = action.payload;
    },
    
  }
});

export const {setCourses} = 
  coursesPageSlice.actions;

const CoursesPageReducers = coursesPageSlice.reducer;
export default CoursesPageReducers;