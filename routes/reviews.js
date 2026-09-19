const express = require("express");
const router = express.Router({mergeParams: true});
const { reviewSchema }= require('../schema.js');
const wrapAsync= require('../public/utils/wrapAsync.js');
const ExpressError= require('../public/js/ExpressError.js');
const Review= require('../models/reviews.js');
const Listing = require("../models/listing.js");
const { isLoggedIn }= require("../middleware/authentication.js");


//review validation
const ValidateReview = (req, res, next)=>{
    let {error}= reviewSchema.validate(req.body);
    if(error){
        let errMsg= error.details.map(el=> el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
            next();
        }
}


//review section

//review post route
router.post("/", ValidateReview, isLoggedIn, wrapAsync(async(req, res)=>{
    let listing= await Listing.findById(req.params.id);
    let newReview= new Review(req.body.review);
    newReview.listing = listing._id; // Associate the review with the listing
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();

    console.log("Review saved to MongoDB");
    
    req.flash("success", "Thank You for reviewing us!");
    res.redirect(`/listings/${listing._id}`);
}));

//delete review route
router.delete("/:reviewId", isLoggedIn, wrapAsync(async(req, res)=>{
    let {id, reviewId}= req.params;
    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review Deleted");
    res.redirect(`/listings/${id}`);
}));

//edit review
router.get("/:reviewId/editReview", isLoggedIn, wrapAsync(async (req, res) => {

    let { id, reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
        req.flash("error", "Review not found");
        return res.redirect(`/listings/${id}`);
    }

    res.render("listings/editReview.ejs", {
        review,
        listingId: id
    });

}));

//show updated review
router.put("/:reviewId", ValidateReview, wrapAsync(async (req, res) => {

    let { id, reviewId } = req.params;

    await Review.findByIdAndUpdate(
        reviewId,
        { ...req.body.review }
    );

    req.flash("success", "Review Updated");

    res.redirect(`/listings/${id}`);

}));

module.exports = router;