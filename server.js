const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const isPincode = (val) => /^[1-9][0-9]{5}$/.test(val);

app.get("/api/pincodes", async (req, res) => {
  const query = (req.query.q || "").trim();

  if (!query) {
    return res.json({ success: true, count: 0, data: [] });
  }

  try {
    const isPin = isPincode(query);
    const targetUrl = isPin
      ? `https://api.postalpincode.in/pincode/${query}`
      : `https://api.postalpincode.in/postoffice/${encodeURIComponent(query)}`;

    const apiRes = await axios.get(targetUrl);
    const dataBlock = apiRes.data && apiRes.data[0];

    if (
      !dataBlock ||
      dataBlock.Status !== "Success" ||
      !Array.isArray(dataBlock.PostOffice)
    ) {
      return res.json({ success: true, count: 0, data: [] });
    }


    let records = dataBlock.PostOffice;

    if (!isPin) {
      const bangaloreOnly = records.filter((item) => {
        const d = (item.District || "").toLowerCase();
        const div = (item.Division || "").toLowerCase();
        const state = (item.State || "").toLowerCase();
        return (
          d.includes("bangalore") ||
          d.includes("bengaluru") ||
          div.includes("bangalore") ||
          state === "karnataka"
        );
      });


      if (bangaloreOnly.length > 0) {
        records = bangaloreOnly;
      }
    }

    const results = records.map((item) => ({
      pincode: item.Pincode,
      area: item.Name,
      branchType: item.BranchType,
      deliveryStatus: item.DeliveryStatus,
      district: item.District,
      division: item.Division,
      circle: item.Circle,
      state: item.State,
    }));

    res.json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (err) {
    console.error("API Error:", err.message);
    res
      .status(500)
      .json({ success: false, message: "API failed to fetch records." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
