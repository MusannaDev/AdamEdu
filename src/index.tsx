import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";
import App from "./app/App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter as Router } from "react-router-dom";
import "./css/index.css";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "./app/MaterialTheme";
import ContextProvider from "./app/context/ContextProvider";
import { SocketProvider } from "./app/context/SocketContext";

const container = document.getElementById("root")!;
const root = createRoot(container);

// GLOBAL INTEGRATION -> REDUX MUI ROUTER
root.render(  <React.StrictMode>
    <Provider store={store}>
      <ContextProvider>
        <SocketProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline /> {/* provides using same for browsers */}
          <Router>
            <App />
          </Router>
        </ThemeProvider>
        </SocketProvider>
      </ContextProvider>
    </Provider>
  </React.StrictMode>,
);



// components 

// screen components -> biggest component like mirror shows full screen

// sectional components -> for pages

// reusable components -> for reusable components

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
