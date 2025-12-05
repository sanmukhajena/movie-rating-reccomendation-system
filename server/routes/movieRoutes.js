const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");
const auth = require("../middleware/auth");

// All routes require authentication
router.use(auth);

// Main movie routes
router.get("/popular", movieController.getPopularMovies);
router.get("/search", movieController.searchMovies);
router.get("/trending", movieController.getTrendingMovies);
router.get("/top-rated", movieController.getTopRatedMovies);
router.get("/now-playing", movieController.getNowPlayingMovies);
router.get("/upcoming", movieController.getUpcomingMovies);

// Genre routes
router.get("/genres", movieController.getGenres);
router.get("/by-genre", movieController.getMoviesByGenre);

// Movie details routes
router.get("/:id", movieController.getMovieDetails);
router.get("/:id/credits", movieController.getMovieCredits);
router.get("/:id/videos", movieController.getMovieVideos);
router.get("/:id/similar", movieController.getSimilarMovies);
router.get("/:id/recommendations", movieController.getMovieRecommendations);
router.get("/:id/tmdb-reviews", movieController.getTMDBMovieReviews);
router.get("/:id/watch-providers", movieController.getMovieWatchProviders);

module.exports = router;
