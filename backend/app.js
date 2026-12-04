const express = require("express");
const cors = require("cors");
const { getRandomAirport } = require("./database");

const app = express();
app.use(cors());
const PORT = 3000;

app.get("/api/random-airport", (req, res) => {
  try {
    const airport = getRandomAirport();

    res.status(200).json({ airport });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching airports", error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
