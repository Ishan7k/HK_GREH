//EXPRESS ROUTER FOR REVIEWS!! -------------------->

const express = require("express");
const router = express.Router( {mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js"); //- Provides a structured way to send error responses from your Express routes or middleware
// const { reviewSchema } = require("../schema.js");
const Review = require("../models/review.js"); //review ke lie jo manae review.js me usko bula rhe
const Listing = require("../models/listing.js"); //listing jo manae listing.js me usko bula rhe
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");

//MVC review controller
const reviewController = require("../controllers/reviews.js");

//Review from app.js
//Post Review Route -adding review validation middleware
router.post(
    "/",
    isLoggedIn,
    validateReview, 
    wrapAsync(reviewController.createReview));

//delete reviews
router.delete(
    "/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
);

module.exports = router;