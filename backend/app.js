import express from 'express';
import cors from 'cors';
import db from './src/db.js';
import dotenv from 'dotenv';   
import bcrypt from 'bcrypt'; // FIXED: was 'bcryp'
import jwt from "jsonwebtoken";
import { suggestMovies} from "./aiClient.js";
import { getMovieDetails } from "./tmdbClient.js";


const router = express.Router();



dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// for the Ai integration


const saltRounds = 10; // FIXED: consistent casing


app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json()); // this is crucial for the POST request to work


// for the AI integration




app.post("/api/suggest-movie", async (req, res) => {
  const { description } = req.body;
  if (!description) return res.status(400).json({ error: "Missing description" });

  try {
    const suggestions = await suggestMovies(description);
    

    res.json({ suggestions });
console.log("AI suggestions:", suggestions);
    suggestions.forEach(async (s) =>{
      const details = await getMovieDetails(s.title, s.year);
      console.log("Movie details for suggestion:", details);
    });
    

  } catch (err) {
    console.error("Gemini AI error:", err);
    res.status(500).json({ error: "AI suggestion failed" });
  }
});


app.post('/api/get-movie-details', async (req, res) => {
  const { title, year } = req.body;
  if (!title) return res.status(400).json({ error: "Missing title" });
  if (!year) return res.status(400).json({ error: "Missing year" });

  try {
    const details = await getMovieDetails(title, year);
    res.json(details);
  } catch (err) {
    console.error("Error fetching movie details:", err);
    res.status(500).json({ error: "Failed to fetch movie details" });
  }
});


// --- Register a new user ---
app.post('/auth/register', async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const existingEmail = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    const existingUsername = await db.query('SELECT * FROM users WHERE username = $1', [username]);
    if (existingEmail.rows.length > 0 || existingUsername.rows.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const passwordHash = await bcrypt.hash(password, saltRounds); // FIXED: bcrypt and saltRounds

    const result = await db.query(
      'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email',
      [username, email, passwordHash]
    );

    res.status(201).json({ user: result.rows[0] }); // FIXED: use status, not send
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Database error' });
  }
});

// --- Login ---
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Missing required fields" });

  try {
    // Find user by email
    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];
    if (!user)
      return res.status(401).json({ error: "Invalid credentials" });

    // Compare password
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid)
      return res.status(401).json({ error: "Invalid credentials" });

    // Optionally, create a JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: { id: user.id, username: user.username, email: user.email }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// --- JWT Auth Middleware ---
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// --- Protected route example ---
app.get('/auth/me', authenticateToken, async (req, res) => {
  res.json({ user: req.user });
});

// --- Search history routes ---
app.get('/api/search-history', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM search_history ORDER BY count DESC LIMIT 10');
    res.json(result.rows);
    console.log(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Add POST route to add or update search history
app.post('/api/search-history', async (req, res) => {
  const { search_term, count, poster_url } = req.body;
  if (!search_term || !poster_url) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    // Check if search_term already exists
    const existing = await db.query('SELECT * FROM search_history WHERE search_term = $1', [search_term]);
    if (existing.rows.length > 0) {
      // Update count
      const updated = await db.query(
        'UPDATE search_history SET count = count + 1 WHERE search_term = $1 RETURNING *',
        [search_term]
      );
      return res.json(updated.rows[0]);
    } else {
      // Insert new record
      const inserted = await db.query(
        'INSERT INTO search_history (search_term, count, poster_url) VALUES ($1, $2, $3) RETURNING *',
        [search_term, count || 1, poster_url]
      );
      return res.status(201).json(inserted.rows[0]);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/', (req, res) => {
  res.send('Hello World!');
});





// --- Watch Later routes ---

app.post("/api/watch-later",  async (req, res) => {
  const userId = req.body.userid; // comes from JWT after auth
  const { movieId, title, poster_path, description } = req.body;
  console.log(userId, movieId, title, poster_path, description);
  if (!movieId || !title || !poster_path) {
    return res.status(400).json({ error: "Missing required fields" });
    
  }

  try {
    const query = `
      INSERT INTO watch_later (user_id, movie_id, title, poster_path, description)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (user_id, movie_id) DO NOTHING
      RETURNING *;
    `;
    const values = [userId, movieId, title, poster_path, description];

    const result = await db.query(query, values);
    console.log(userId, movieId, title, poster_path, description);
    if (result.rows.length === 0) {
      return res.status(200).json({ message: "Already added to Watch Later" });
    }

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error adding to watch later:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// 🟣 Get all Watch Later movies for a specific user
app.get("/api/watch-later/:userId",  async (req, res) => {
  const userId = req.params.userId;
  console.log("Fetching watch later list for user:", userId);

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





// app.post("/api/watch-later",   async (req, res) => {
//   const userId = req.body.userid;
//   const { movieId, title, poster_path, description } = req.body;
//   try {
//     await pool.query(
//       "INSERT INTO watch_later (user_id, movie_id, title, poster_path, description) VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING",
//       [userId, movieId, title, poster_path, description]
//     );
//     res.json({ success: true });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to add movie to watch later" });
//   }
// });


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});