import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainApp from "./components/MainApp";
import WatchLater from "./components/WatchLater";
import LogIn from "./components/LogIn";
import SignUp from "./components/SignUp";
import LandingPage from "./components/LandingPage";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { Navigate } from "react-router-dom";



const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LogIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route
  path="/app"
  element={
    <ProtectedRoute>
      <MainApp />
    </ProtectedRoute>
  }
/>
      <Route
        path="/watchlater"
        element={
          <ProtectedRoute>
            <WatchLater  />
          </ProtectedRoute>
        }
      />
    </Routes>
  </Router>
);

export default App;
