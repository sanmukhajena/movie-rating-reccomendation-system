const axios = require("axios");

const TMDB_BASE_URL =
  process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3";
const TMDB_API_KEY = process.env.TMDB_API_KEY;

if (!TMDB_API_KEY) {
  console.error("⚠️ TMDB_API_KEY is not set in environment variables!");
}

const tmdbAPI = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

// Helper function to make TMDB API calls
const tmdbRequest = async (endpoint, params = {}) => {
  try {
    const response = await tmdbAPI.get(endpoint, { params });
    return response.data;
  } catch (error) {
    console.error("TMDB API Error:", error.response?.data || error.message);
    throw new Error(
      error.response?.data?.status_message || "Failed to fetch data from TMDB"
    );
  }
};

// Get popular movies
const getPopularMovies = async (page = 1) => {
  return await tmdbRequest("/movie/popular", { page });
};

// Search movies
const searchMovies = async (query, page = 1) => {
  return await tmdbRequest("/search/movie", { query, page });
};

// Get movie details
const getMovieDetails = async (movieId) => {
  return await tmdbRequest(`/movie/${movieId}`, {
    append_to_response: "credits,videos,similar,recommendations",
  });
};

// Get trending movies
const getTrendingMovies = async (timeWindow = "week") => {
  return await tmdbRequest(`/trending/movie/${timeWindow}`);
};

// Get top rated movies
const getTopRatedMovies = async (page = 1) => {
  return await tmdbRequest("/movie/top_rated", { page });
};

// Get now playing movies
const getNowPlayingMovies = async (page = 1) => {
  return await tmdbRequest("/movie/now_playing", { page });
};

// Get upcoming movies
const getUpcomingMovies = async (page = 1) => {
  return await tmdbRequest("/movie/upcoming", { page });
};

// Get movie by genre
const getMoviesByGenre = async (genreId, page = 1) => {
  return await tmdbRequest("/discover/movie", {
    with_genres: genreId,
    page,
  });
};

// Get genres list
const getGenres = async () => {
  return await tmdbRequest("/genre/movie/list");
};

// Get movie credits (cast and crew)
const getMovieCredits = async (movieId) => {
  return await tmdbRequest(`/movie/${movieId}/credits`);
};

// Get movie videos (trailers, teasers)
const getMovieVideos = async (movieId) => {
  return await tmdbRequest(`/movie/${movieId}/videos`);
};

// Get similar movies
const getSimilarMovies = async (movieId, page = 1) => {
  return await tmdbRequest(`/movie/${movieId}/similar`, { page });
};

// Get movie recommendations
const getMovieRecommendations = async (movieId, page = 1) => {
  return await tmdbRequest(`/movie/${movieId}/recommendations`, { page });
};

// Get movie reviews
const getMovieReviews = async (movieId, page = 1) => {
  return await tmdbRequest(`/movie/${movieId}/reviews`, { page });
};

// Get movie watch providers
const getMovieWatchProviders = async (movieId) => {
  return await tmdbRequest(`/movie/${movieId}/watch/providers`);
};

module.exports = {
  getPopularMovies,
  searchMovies,
  getMovieDetails,
  getTrendingMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
  getMoviesByGenre,
  getGenres,
  getMovieCredits,
  getMovieVideos,
  getSimilarMovies,
  getMovieRecommendations,
  getMovieReviews,
  getMovieWatchProviders,
};
