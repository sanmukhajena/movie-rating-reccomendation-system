const Review = require("../models/Review");
const Rating = require("../models/Rating");
const tmdb = require("../utils/tmdb");

// Create or update review
exports.createReview = async (req, res) => {
  try {
    const { movieId, rating, reviewText } = req.body;
    const userId = req.userId;

    const existingReview = await Review.findOne({ userId, movieId });
    if (existingReview) {
      existingReview.rating = rating;
      existingReview.reviewText = reviewText;
      existingReview.updatedAt = Date.now();
      await existingReview.save();
      return res.json({ success: true, review: existingReview });
    }

    const review = new Review({ userId, movieId, rating, reviewText });
    await review.save();

    await Rating.findOneAndUpdate(
      { userId, movieId },
      { rating },
      { upsert: true }
    );

    res.status(201).json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get reviews by movie
exports.getReviewsByMovie = async (req, res) => {
  try {
    const { movieId } = req.params;
    const reviews = await Review.find({ movieId })
      .populate("userId", "name email")
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get user reviews
exports.getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ userId: req.userId }).sort({
      createdAt: -1,
    });
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Rate a movie
exports.rateMovie = async (req, res) => {
  try {
    const { movieId, rating } = req.body;
    const userId = req.userId;

    if (rating < 1 || rating > 5) {
      return res
        .status(400)
        .json({ success: false, message: "Rating must be between 1 and 5" });
    }

    const ratingDoc = await Rating.findOneAndUpdate(
      { userId, movieId },
      { rating },
      { upsert: true, new: true }
    );

    res.json({ success: true, rating: ratingDoc });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get user ratings
exports.getUserRatings = async (req, res) => {
  try {
    const ratings = await Rating.find({ userId: req.userId });
    res.json({ success: true, ratings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get smart recommendations based on user ratings (Pure MERN)
exports.getRecommendations = async (req, res) => {
  try {
    const userId = req.userId;

    // 1. Get user's high-rated movies (4 stars and above)
    const highRatings = await Rating.find({ userId, rating: { $gte: 4 } })
      .sort({ rating: -1, createdAt: -1 })
      .limit(10); // Analyze top 10 high-rated movies

    if (highRatings.length === 0) {
      // If no high ratings, return popular movies as fallback
      const popularMovies = await tmdb.getPopularMovies(1);
      return res.json({
        success: true,
        recommendations: popularMovies.results.slice(0, 12),
        message: "Popular movies (Rate some movies to get personalized recommendations)",
      });
    }

    // 2. Fetch full details for these movies to get their genres
    const movieDetailsPromises = highRatings.map((r) =>
      tmdb.getMovieDetails(r.movieId)
    );
    const movieDetails = await Promise.all(movieDetailsPromises);

    // 3. Aggregate genres to find the user's favorite
    const genreCounts = {};
    movieDetails.forEach((movie) => {
      if (movie.genres) {
        movie.genres.forEach((genre) => {
          genreCounts[genre.id] = (genreCounts[genre.id] || 0) + 1;
        });
      }
    });

    // Find the genre ID with the highest count
    let topGenreId = null;
    let maxCount = 0;
    for (const [id, count] of Object.entries(genreCounts)) {
      if (count > maxCount) {
        maxCount = count;
        topGenreId = id;
      }
    }

    if (!topGenreId) {
      // Fallback if no genres found (unlikely)
      const trending = await tmdb.getTrendingMovies("week");
      return res.json({
        success: true,
        recommendations: trending.results.slice(0, 12),
        message: "Trending movies",
      });
    }

    // 4. Fetch movies for the top genre
    const genreMovies = await tmdb.getMoviesByGenre(topGenreId, 1);

    // 5. Filter out movies the user has already rated
    const allUserRatings = await Rating.find({ userId }).select("movieId");
    const ratedMovieIds = new Set(allUserRatings.map((r) => r.movieId));

    const recommendations = genreMovies.results.filter(
      (movie) => !ratedMovieIds.has(movie.id)
    );

    // If we filtered out too many, fetch page 2
    if (recommendations.length < 6) {
      const moreGenreMovies = await tmdb.getMoviesByGenre(topGenreId, 2);
      const moreRecs = moreGenreMovies.results.filter(
        (movie) => !ratedMovieIds.has(movie.id)
      );
      recommendations.push(...moreRecs);
    }

    res.json({
      success: true,
      recommendations: recommendations.slice(0, 12),
      message: `Based on your interest in ${movieDetails.find(m => m.genres.some(g => g.id == topGenreId))?.genres.find(g => g.id == topGenreId)?.name || "your favorite genres"
        }`,
    });

  } catch (error) {
    console.error("Recommendations error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete a review
exports.deleteReview = async (req, res) => {
  try {
    const { movieId } = req.params;
    const userId = req.userId;

    const review = await Review.findOneAndDelete({ userId, movieId });

    if (!review) {
      return res
        .status(404)
        .json({ success: false, message: "Review not found" });
    }

    res.json({ success: true, message: "Review deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = exports;
