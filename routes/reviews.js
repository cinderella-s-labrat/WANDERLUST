const express = require("express");
const router = express.Router({mergeParams: true});
const { reviewSchema }= require('../schema.js');
const wrapAsync= require('../public/utils/wrapAsync.js');
const ExpressError= require('../public/js/ExpressError.js');
const Review= require('../models/reviews.js');
const Listing = require("../models/listing.js");
const { isLoggedIn, ValidateReview, isReviewAuthor }= require("../middleware/authentication.js");
const reviewController= require('../controllers/reviews.js');


//review section

//review post route
router.post("/", ValidateReview, isLoggedIn, wrapAsync(reviewController.createReview));

//review delete and update route
router
    .route("/:reviewId")
    .delete(isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview))
    .put( ValidateReview, wrapAsync(reviewController.updateReview));

//delete review
// router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

//edit review
router.get("/:reviewId/editReview", isLoggedIn, wrapAsync(reviewController.editReview));

//show updated review
// router.put("/:reviewId", ValidateReview, wrapAsync(reviewController.updateReview));

module.exports = router;