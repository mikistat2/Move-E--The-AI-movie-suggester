import express from "express";
import cors from "cors";
import { Pool } from "pg";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { suggestMovies } from "./aiClient.js";
import { getMovieDetails } from "./tmdbclient.js";

dotenv.config();

// 🟣 Initialize PostgreSQL connection FIRST
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});
const db = pool;

// Test database connection
db.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("❌ Database connection error:", err);
  } else {
    console.log("✅ Database connected:", res.rows);
  }
});

// 🟢 App setup
const app = express();
const port = process.env.PORT || 5000;
const saltRounds = 10;

// 🧩 Middleware
app.use(cors({
  origin: "https://move-e.vercel.app/", // or Netlify domain
  credentials: true
}));
app.use(express.json());

// ========================================================================
// 🧠 AI Integration Routes
// ========================================================================

app.post("/api/suggest-movie", async (req, res) => {
  const { description } = req.body;
  if (!description) return res.status(400).json({ error: "Missing description" });

  try {
    const suggestions = await suggestMovies(description);
    console.log("AI suggestions:", suggestions);

    // Optional: fetch details for each suggestion
    for (const s of suggestions) {
      const details = await getMovieDetails(s.title, s.year);
      console.log("Movie details for suggestion:", details);
    }

    res.json({ suggestions });
  } catch (err) {
    console.error("Gemini AI error:", err);
    res.status(500).json({ error: "AI suggestion failed" });
  }
});

app.post("/api/get-movie-details", async (req, res) => {
  const { title, year } = req.body;
  if (!title) return res.status(400).json({ error: "Missing title" });

  try {
    const details = await getMovieDetails(title, year);
    res.json(details);
  } catch (err) {
    console.error("Error fetching movie details:", err);
    res.status(500).json({ error: "Failed to fetch movie details" });
  }
});

// ========================================================================
// 👤 Authentication Routes
// ========================================================================

// --- Register new user ---
app.post("/auth/register", async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ error: "Missing required fields" });

  try {
    const existingEmail = await db.query("SELECT * FROM users WHERE email = $1", [email]);
    const existingUsername = await db.query("SELECT * FROM users WHERE username = $1", [username]);
    if (existingEmail.rows.length > 0 || existingUsername.rows.length > 0)
      return res.status(400).json({ error: "User already exists" });

    const passwordHash = await bcrypt.hash(password, saltRounds);

    const result = await db.query(
      "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email",
      [username, email, passwordHash]
    );

    res.status(201).json({ user: result.rows[0] });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// --- Login ---
app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Missing required fields" });

  try {
    const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
    const user = result.rows[0];
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, user: { id: user.id, username: user.username, email: user.email } });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// --- JWT Middleware ---
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// --- Protected route example ---
app.get("/auth/me", authenticateToken, async (req, res) => {
  res.json({ user: req.user });
});

// ========================================================================
// 🔍 Search History Routes
// ========================================================================

app.get("/api/search-history", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM search_history ORDER BY count DESC LIMIT 10");
    res.json(result.rows);
  } catch (err) {
    console.error("Search history error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/api/search-history", async (req, res) => {
  const { search_term, count, poster_url } = req.body;
  if (!search_term || !poster_url)
    return res.status(400).json({ error: "Missing required fields" });

  try {
    const existing = await db.query("SELECT * FROM search_history WHERE search_term = $1", [search_term]);
    if (existing.rows.length > 0) {
      const updated = await db.query(
        "UPDATE search_history SET count = count + 1 WHERE search_term = $1 RETURNING *",
        [search_term]
      );
      return res.json(updated.rows[0]);
    } else {
      const inserted = await db.query(
        "INSERT INTO search_history (search_term, count, poster_url) VALUES ($1, $2, $3) RETURNING *",
        [search_term, count || 1, poster_url]
      );
      return res.status(201).json(inserted.rows[0]);
    }
  } catch (err) {
    console.error("Search history insert error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// ========================================================================
// 🎬 Watch Later Routes
// ========================================================================

app.post("/api/watch-later", async (req, res) => {
  const userId = req.body.userid;
  const { movieId, title, poster_path, description } = req.body;

  if (!movieId || !title || !poster_path)
    return res.status(400).json({ error: "Missing required fields" });

  try {
    const query = `
      INSERT INTO watch_later (user_id, movie_id, title, poster_path, description)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (user_id, movie_id) DO NOTHING
      RETURNING *;
    `;
    const result = await db.query(query, [userId, movieId, title, poster_path, description]);

    if (result.rows.length === 0)
      return res.status(200).json({ message: "Already added to Watch Later" });

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error adding to watch later:", err);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/api/watch-later/:userId", async (req, res) => {
  const userId = req.params.userId;

  try {
    const result = await db.query(
      "SELECT * FROM watch_later WHERE user_id = $1 ORDER BY added_at DESC",
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching watch later list:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// ========================================================================
// 🧭 Default Route
// ========================================================================
app.get("/", (req, res) => {
  res.send("🎬 Movie Suggestion Backend is Running!");
});

// ========================================================================
// 🚀 Start Server
// ========================================================================
app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
});
