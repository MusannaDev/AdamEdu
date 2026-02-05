import { createSelector } from "reselect";
import { AppRootState, CoursesPageState, } from "../../../lib/types/screen";

const selectCoursesPage = (state: AppRootState) => state.coursesPage;



export const retrieveCourses = createSelector(
  selectCoursesPage,
  (CoursesPage: CoursesPageState) => CoursesPage.courses
);