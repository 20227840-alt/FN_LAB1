const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb+srv://virtues:09150013765@cluster0.eja6iul.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(console.error);

const feedbackSchema = new mongoose.Schema({
  studentName: String,
  course: String,
  rating: Number,
  comments: String,
});

const User = mongoose.model("feedback", feedbackSchema, "feedback");

app.post("/feedback", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json({ message: "User Feedback submitted successfully.", user });
  } catch (err) {
    
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));