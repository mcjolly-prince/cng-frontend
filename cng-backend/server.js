const express = require("express");
const connectDB = require("./config/database");
const app = express();
const authRoutes = require("./routes/auth");
app.use(express.json());

const port = 6002
connectDB();

app.get("/", (req, res) => {
  res.send("This is the walk to greatness")
});

app.use("/api/auth", authRoutes);

app.listen(port, () => {
  console.log(`App is listening on ${port}`)
});
