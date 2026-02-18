import { Route, Switch, useRouteMatch } from "react-router-dom";
import Contact from "./contact";



export default function ContactPage() {
  const contact = useRouteMatch();
  console.log("contact:", contact);

  return (
    <div className={"courses-page"}>
      <Switch>

        <Route path={`${contact.path}`}>
          <Contact />
        </Route>

      </Switch>
    </div>
  )
}