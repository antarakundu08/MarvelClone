import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CampaignCreation from "./pages/CampaignCreation";
import CampaignDetails from "./pages/CampaignDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CampaignCreation />} />
        <Route path="/details" element={<CampaignDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
