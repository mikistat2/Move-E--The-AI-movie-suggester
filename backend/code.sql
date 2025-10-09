CREATE TABLE watch_later (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  movie_id INTEGER NOT NULL,
  title TEXT,
  poster_path TEXT,
  description TEXT,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

