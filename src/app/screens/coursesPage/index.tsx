import React from "react";
import { Route, Switch, useRouteMatch } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import Courses from "./Courses";
import "../../../css/courses.css";


interface CoursesPageProps {
  onAdd: (item: CartItem) => void;
}

 export default function CoursesPage(props: CoursesPageProps) {
  const { onAdd } = props;
  const courses = useRouteMatch();
  console.log("courses:", courses);

  return (
    <div className={"courses-page"}>
      <Switch>

        <Route path={`${courses.path}`}>
          <Courses onAdd={onAdd} />
        </Route>

      </Switch>
    </div>
  )
}
