import { useState } from "react";
import "./App.css";
import Dashboard from "./components/dashboard";
import Creators from "./components/creators";
import Userprofile from "./components/creators/userProfile";
import { Route, Routes } from "react-router-dom";
import Myprofile from "./components/myProfile";

function App() {
  return (
    <Routes >
      <Route path="/" element={<Dashboard />} />
      <Route path="/creators" element={<Creators />} />
      <Route path="/userProfile" element={<Userprofile />} />
      <Route path="/MyProjects" element={<Myprofile />} />
    </Routes>
  );
}

export default App;
