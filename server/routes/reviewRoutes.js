const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const auth = require("../middleware/auth");

router.post("/review", auth, reviewController.createReview);
router.get("/review/movie/:movieId", auth, reviewController.getReviewsByMovie);
router.get("/review/user", auth, reviewController.getUserReviews);
router.post("/rating", auth, reviewController.rateMovie);
router.get("/rating/user", auth, reviewController.getUserRatings);
router.get("/recommendations", auth, reviewController.getRecommendations);

module.exports = router;
