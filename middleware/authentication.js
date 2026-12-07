const Listing= require('../models/listing.js');
const ExpressError= require('../public/js/ExpressError.js');
const { listingSchema }= require('../schema.js');
const { reviewSchema }= require('../schema.js');
const Review= require('../models/reviews.js');



//login authorization middleware
module.exports.isLoggedIn = (req, res, next)=>{
    console.log(req.user);
    if(!req.isAuthenticated()){
        req.session.redirectUrl= req.originalUrl;
        req.flash("error", "Login Required");
        return res.redirect("/login");
    }
    next();
};

//session middleware
module.exports.saveRedirectUrl =(req, res, next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

//authorization middleware
module.exports.isAuthorized = async (req, res, next) =>{
    let { id }= req.params;
    let listing= await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error", "Authorization error.");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

//validation middleware
module.exports.ValidateListing=  (req, res, next)=>{
        let {error}= listingSchema.validate(req.body);
        if(error){
            let errMsg= error.details.map(el=> el.message).join(",");
            throw new ExpressError(400, errMsg);
        }
        next();
};

//review validation
module.exports.ValidateReview = (req, res, next)=>{
    let {error}= reviewSchema.validate(req.body);
    if(error){
        let errMsg= error.details.map(el=> el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
            next();
        }
};

//review authorization middleware
module.exports.isReviewAuthor = async (req, res, next) =>{
    let {id, reviewId }= req.params;
    let review= await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error", "You are not the author of this review.");
        return res.redirect(`/listings/${id}`);
    }
    next();
};