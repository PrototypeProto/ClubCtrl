import { StrictMode } from "react";
// import React from "react";
// import { createRoot } from "react-dom/client";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { App } from "./App.tsx";
import Image from "./components/Image.tsx";
// import TextBox from "./components/TextBox.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<App />} />
        <Route path="about" element={<Image />} />

        <Route path="extra">
          {/* <Route index element={<TextBox />} /> */}
          <Route path="1" element={<Image />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
