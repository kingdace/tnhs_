import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "../css/app.css";

const root = ReactDOM.createRoot(document.getElementById("app"));

root.render(
    React.createElement(
        React.StrictMode,
        null,
        React.createElement(
            BrowserRouter,
            {
                future: {
                    v7_startTransition: true,
                    v7_relativeSplatPath: true,
                },
            },
            React.createElement(App)
        )
    )
);
