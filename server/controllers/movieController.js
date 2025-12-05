const tmdb = require("../utils/tmdb");

// Get popular movies
exports.getPopularMovies = async (req, res) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdb.getPopularMovies(page);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Search movies
exports.searchMovies = async (req, res) => {
  try {
    const { query, page = 1 } = req.query;

    if (!query) {
      return res
        .status(400)
        .json({ success: false, message: "Search query is required" });
    }

    const data = await tmdb.searchMovies(query, page);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get movie details
exports.getMovieDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await tmdb.getMovieDetails(id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get trending movies
exports.getTrendingMovies = async (req, res) => {
  try {
    const { timeWindow = "week" } = req.query;
    const data = await tmdb.getTrendingMovies(timeWindow);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get top rated movies
exports.getTopRatedMovies = async (req, res) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdb.getTopRatedMovies(page);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get now playing movies
exports.getNowPlayingMovies = async (req, res) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdb.getNowPlayingMovies(page);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get upcoming movies
exports.getUpcomingMovies = async (req, res) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdb.getUpcomingMovies(page);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get movies by genre
exports.getMoviesByGenre = async (req, res) => {
  try {
    const { genreId, page = 1 } = req.query;

    if (!genreId) {
      return res
        .status(400)
        .json({ success: false, message: "Genre ID is required" });
    }

    const data = await tmdb.getMoviesByGenre(genreId, page);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMovieWatchProviders = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await tmdb.getMovieWatchProviders(id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get genres
exports.getGenres = async (req, res) => {
  try {
    const data = await tmdb.getGenres();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get movie credits
exports.getMovieCredits = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await tmdb.getMovieCredits(id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get movie videos
exports.getMovieVideos = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await tmdb.getMovieVideos(id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get similar movies
exports.getSimilarMovies = async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1 } = req.query;
    const data = await tmdb.getSimilarMovies(id, page);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get movie recommendations
exports.getMovieRecommendations = async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1 } = req.query;
    const data = await tmdb.getMovieRecommendations(id, page);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get movie reviews from TMDB
exports.getTMDBMovieReviews = async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1 } = req.query;
    const data = await tmdb.getMovieReviews(id, page);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
