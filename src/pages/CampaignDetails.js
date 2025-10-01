import React from "react";

const CampaignDetails = () => {
  return (
    <div
      style={{
        backgroundColor: "#f9f9f9",
        minHeight: "100vh",
        padding: "20px",
        overflowY: "auto",
      }}
    >
      {/* Top Section */}
      <div style={{ background: "#fff", padding: "20px", borderRadius: "8px" }}>
        <h2>Upcoming sale <span style={{ color: "orange" }}>Approval pending</span></h2>
        <div style={{ background: "#ffe6e6", padding: "10px", borderRadius: "5px", margin: "10px 0" }}>
          ⚠️ Campaign rejected with note: The template uses non-compliant wording in Section 2.  
          Please revise the hospital expenses disclaimer.
        </div>
        <p><b>Out of 15,017</b> we have found <b>14,017 valid numbers!</b></p>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <div>Sent: <b>14,017</b></div>
          <div>Delivered: <b>7,572</b></div>
          <div>Response: <b>2,158</b></div>
          <div>Conversation: <b>1,590</b></div>
        </div>

        <div style={{ marginTop: "10px" }}>
          Valid Number: <b>67%</b> | Invalid Number: <b>500</b> |  
          Opt-out: <b>13%</b> | Response rate: <b>11.35%</b>
        </div>

        <p style={{ marginTop: "20px" }}>
          <b>Campaign description:</b> End of the season sale of 2024
        </p>

        <div style={{ display: "flex", gap: "30px", marginTop: "10px" }}>
          <div>Total recipients: <b>15,017</b></div>
          <div>Campaign Type: <b>Broadcast</b></div>
          <div>Channel: <b>WhatsApp</b></div>
          <div>Sender ID: <b>98181928198</b></div>
          <div>Total credits consumed: <b>20,000</b></div>
        </div>
      </div>

      {/* Bottom Section */}
      <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", marginTop: "30px" }}>
        <h3>To</h3>
        <p>Leads: Contacts | List: Phone field</p>

        <h3>Compliance Setting</h3>
        <p>Send only to Opted-in numbers</p>

        <h3>When</h3>
        <p>📅 The messages sent on <b>Jan 23, 2024 at 12:00 pm PST</b></p>

        <div style={{ marginTop: "20px" }}>
          <button style={{ padding: "10px 20px", marginRight: "10px" }}>Cancel</button>
          <button
            style={{
              padding: "10px 20px",
              background: "blue",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Edit & Resubmit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;
