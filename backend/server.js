import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcryptjs";

dotenv.config();
const app = express();

// =========================
// MIDDLEWARE
// =========================
app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://localhost:3000",
      "https://https://ldjtclivytcaqnh-3000.bytexl.net",
      "https://ldjtclivytcaqnh-3000.bytexl.net"
    ],
    methods: "GET,POST,PUT,PATCH,DELETE",
  })
);

// =========================
// MONGODB CONNECTION
// =========================
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => {
    console.error("❌ MongoDB Error:", err);
  });

// =============================
// USER SCHEMA
// =============================
const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

// =============================
// SIGNUP ROUTE
// =============================
app.post("/users", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password)
      return res.status(400).json({ error: "All fields required" });

    // Check if user exists
    const exists = await User.findOne({ email });
    if (exists)
      return res.status(409).json({ error: "Email already exists" });

    // Hash password
    const hashedPass = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      email,
      password: hashedPass
    });

    res.status(201).json({ message: "Signup successful", user: newUser });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error. Try again later." });
  }
});

// =============================
// LOGIN ROUTE
// =============================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ error: "User not found" });

    const passMatch = await bcrypt.compare(password, user.password);
    if (!passMatch)
      return res.status(401).json({ error: "Incorrect password" });

    res.json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// =============================
// SUBJECT SCHEMA & ROUTES
// =============================
const subjectSchema = new mongoose.Schema(
  { name: { type: String, required: true, unique: true } },
  { timestamps: true }
);

const Subject = mongoose.model("Subject", subjectSchema);

app.post("/subjects", async (req, res) => {
  try {
    const subject = await Subject.create(req.body);
    res.status(201).json(subject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/subjects", async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =============================
// QUESTION SCHEMA & ROUTES
// =============================
const questionSchema = new mongoose.Schema(
  {
    subjectId: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
    question: { type: String, required: true },
    options: { type: [String], required: true },
    correctAnswer: { type: String, required: true }
  },
  { timestamps: true }
);

const Question = mongoose.model("Question", questionSchema);

app.post("/questions", async (req, res) => {
  try {
    const question = await Question.create(req.body);
    res.status(201).json(question);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/questions/:subjectId", async (req, res) => {
  try {
    const questions = await Question.find({ subjectId: req.params.subjectId });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =============================
// DEFAULT ROUTE
// =============================
app.get("/", (req, res) => {
  res.send("Quiz App Backend Running");
});

// =============================
// START SERVER
// =============================
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
