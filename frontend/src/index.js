import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { BrowserRouter } from "react-router-dom";

// Create a custom theme with the Mulish font
const theme = createTheme({
  typography: {
    fontFamily: `'Mulish', sans-serif`, // Use Mulish font globally
    h1: {
      fontFamily: `'Mulish', sans-serif`, // Apply Mulish for h1
      fontWeight: 700, // Optional: Customize weight for h1
    },
    body1: {
      fontFamily: `'Mulish', sans-serif`, // Apply Mulish for body text
    },
    label: {
      fontFamily: `'Mulish', sans-serif`, // Apply Mulish for h1
      fontWeight: 500,
    },
  },
});

// Wrap the App with ThemeProvider
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <React.StrictMode>
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  // </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
