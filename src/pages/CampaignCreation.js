import React from "react";
import { useNavigate } from "react-router-dom";

const CampaignCreation = () => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate("/details")}
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "2rem",
        fontWeight: "bold",
        cursor: "pointer",
      }}
    >
      Campaign creation
    </div>
  );
};

export default CampaignCreation;
