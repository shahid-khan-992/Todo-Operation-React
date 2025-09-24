import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FormPage from "./FormPage";
import DisplayData from "./DisplayData";
import "./App.css"; // 👈 dark theme CSS yahan se import hoga

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/display" element={<DisplayData />} />
      </Routes>
    </Router>
  );
}

export default App;
