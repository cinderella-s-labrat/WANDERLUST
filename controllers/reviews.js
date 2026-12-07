const Listing= require("../models/listing");
const Review= require("../models/reviews");

//create review
module.exports.createReview= async(req, res)=>{
    let listing= await Listing.findById(req.params.id);
    let newReview= new Review(req.body.review);
    newReview.author = req.user._id;
    newReview.listing = listing._id; // Associate the review with the listing
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();

    // console.log("Review saved to MongoDB");
    
    req.flash("success", "Thank You for reviewing us!");
    res.redirect(`/listings/${listing._id}`);
}

//delete review
module.exports.destroyReview= async(req, res)=>{
    let {id, reviewId}= req.params;
    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review Deleted");
    res.redirect(`/listings/${id}`);
}

//edit review
module.exports.editReview= async (req, res) => {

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

}

//show updated review
module.exports.updateReview= async (req, res) => {

    let { id, reviewId } = req.params;

    await Review.findByIdAndUpdate(
        reviewId,
        { ...req.body.review }
    );

    req.flash("success", "Review Updated");

    res.redirect(`/listings/${id}`);

}