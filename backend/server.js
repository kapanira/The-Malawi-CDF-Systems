const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("CDF Backend Running Successfully");
});

app.get("/projects", (req, res) => {
  res.json([
    {
      projectName: "Road Construction",
      funding: 500,
      duration: 6
    },
    {
      projectName: "School Blocks",
      funding: 300,
      duration: 4
    }
  ]);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
