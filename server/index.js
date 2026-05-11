const express = require("express");
const cors = require("cors");

const app = express(); // IMPORTANT - THIS WAS MISSING

app.use(cors({
  origin: "*"
}));
app.use(express.json());

// -------------------- CHAT API --------------------
app.post("/chat", (req, res) => {
  const msg = (req.body.message || "").toLowerCase();

  if (msg.includes("login") || msg.includes("sign in")) {
  return res.json({
    reply:
      "To login:\n" +
      "1. Go to https://ajantapharma.coact.co.in/login\n" +
      "2. Enter registered email ID\n" +
      "3. Enter password\n" +
      "4. Click Sign In\n" +
      "5. You will be redirected to vendor dashboard"
  });
}




  if (
  msg.includes("add airline") ||
  msg.includes("how to add airline")
) {
  return res.json({
    reply:
      "To add airlines:\n" +
      "1. Login to the system\n" +
      "2. Go to RFQ / Auction List\n" +
      "3. Open latest RFQ\n" +
      "4. Click Expand icon\n" +
      "5. Click Add Airline\n" +
      "6. Enter details\n" +
      "7. Click Submit"
  });
}

if (
  msg.includes("multiple airlines") ||
  msg.includes("can i add multiple airlines")
) {
  return res.json({
    reply: "Yes, you can add multiple airlines in a single RFQ/Auction."
  });
}


if (
  msg.includes("join auction") ||
  msg.includes("how to join auction") ||
  msg.includes("participate auction")
) {
  return res.json({
    reply:
      "To join auction:\n" +
      "1. Go to the Join Auction tab\n" +
      "2. The Auction ID will be auto-captured\n" +
      "3. Review auction details\n" +
      "4. Click on 'Join Auction' button\n" +
      "5. You will be successfully added to the live auction"
  });
}


if (
  msg.includes("place bid") ||
  msg.includes("how to place bid") ||
  msg.includes("submit bid") ||
  msg.includes("participate bidding")
) {
  return res.json({
    reply:
      "To place a bid:\n" +
      "1. See the live auction timers are running.\n" +
      "2. based on airline entry values already amount is auto updated on the submit bid button.\n" +
      "3. Click on Submit Bid button.\n" +
      "4. Your bid will be placed successfully."
  });
}



if (
  msg.includes("change bid value") ||
  msg.includes("submit bid once again") ||
  msg.includes("edit bid") ||
  msg.includes("modify bid")
) {
  return res.json({
    reply:
      "To change the bid value and submit again:\n" +
      "1. Open the active auction.\n" +
      "2. Update the following fields:\n" +
      "- Chargeable Weight (KG)\n" +
      "- Freight (Rs/KG)\n" +
      "- AMS (Currency-INR)\n" +
      "- PAC (Currency-INR)\n" +
      "- AWB (Currency-INR)\n" +
      "- Other Charges (Currency-INR)\n" +
      "3. The total bid amount will be auto-calculated.\n" +
      "4. Click on Submit Bid button again."
  });
}


if (
  msg.includes("maximum bid attempts") ||
  msg.includes("how many bid attempts") ||
  msg.includes("max bid attempts") ||
  msg.includes("bid attempts")
) {
  return res.json({
    reply:
      "Total 5 bid attempts are available for the auction."
  });
}

if (
  msg.includes("more than 5 bids") ||
  msg.includes("submit more than 5 bids") ||
  msg.includes("can i submit more than 5 bids") ||
  msg.includes("more than 5 bid attempts")
) {
  return res.json({
    reply:
      "No, only a maximum of 5 bid attempts are allowed in the auction."
  });
}

if (
  msg.includes("ranking status") ||
  msg.includes("where to see ranking") ||
  msg.includes("rank status") ||
  msg.includes("where i need to see about the ranking status") ||
  msg.includes("ranking")
) {
  return res.json({
    reply:
      "Once you submit your bid, your ranking status will be displayed on the screen below the submit bid button such as L1, L2, or L3."
  });
}


  if (msg.includes("password")) {
    return res.json({
      reply:
        "Click Forgot Password → Enter email → Reset link will be sent"
    });
  }

  if (msg.includes("upload")) {
    return res.json({
      reply:
        "Upload documents in Profile section → PDF under 5MB → Submit"
    });
  }

  return res.json({
    reply:
      "Ask about: registration, auction, bidding, password, document upload"
  });
});

// -------------------- SERVER START --------------------
const PORT = process.env.PORT || 5000; 
app.listen(PORT, () => {
console.log("Server started on port",PORT); 
});
