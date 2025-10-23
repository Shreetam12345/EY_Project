import { useState } from 'react'
import './index.css';

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import LoginSignupPage from "./pages/LoginSignupPage";
import MainAgentPage from "./pages/MainAgentPage";
import ResultPage from "./pages/ResultPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<LoginSignupPage />} />
        <Route path="/agent" element={<MainAgentPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </Router>
  );
}

export default App;


