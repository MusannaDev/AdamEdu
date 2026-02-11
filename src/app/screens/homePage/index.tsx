import React, { useEffect } from "react"; 
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setNewDishes, setPopularCourses, setPopularDishes, setTopUsers } from "./slice";
import { Product } from "../../../lib/types/product";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";
import { Course } from "../../../lib/types/course";
import CoursesSection from "./CoursesSection";
import FeaturesSection from "./FeaturesSection";
import CTASection from "./CTASection";
import CourseService from "../../services/CourseService";
import { CourseCollection } from "../../../lib/enums/course.enum";
import "../../../css/home.css"

/* REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularDishes: (data: Product[]) => dispatch (setPopularDishes(data)),
  setNewDishes: (data: Product[]) => dispatch(setNewDishes(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
  setPopularCourses: (data: Course[]) => dispatch(setPopularCourses(data)),
});


export default function HomePage() {
  const { setTopUsers } = actionDispatch(useDispatch());
  const { setPopularCourses } = actionDispatch(useDispatch());
  // Selector: Store => Data
  
  useEffect(() => {
    const course = new CourseService();
    course
      .getCourses({
        page: 1,
        limit: 4,
        order: "courseViews",
        CourseCollection: CourseCollection.IT,
      })
      .then(data => {
        setPopularCourses(data);
      })
      .catch((err) => console.log(err));
      
    // componentDidMount
    // Backend server data request => Data
    const member = new MemberService();
    member
      .getTopUsers()
      .then(data => {
        setTopUsers(data);
      })
      .catch((err) => console.log(err));
    // Slice: Data => Store

  }, [setPopularCourses, setTopUsers]);

  return(
    <div className={"homepage"}>
      <CoursesSection />
      <FeaturesSection/>
      <CTASection/>
      <Advertisement />
      <ActiveUsers />
      <Events />
    </div>
    )
}
