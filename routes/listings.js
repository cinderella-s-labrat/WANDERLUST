const express = require("express");
const router = express.Router();
const Listing= require('../models/listing.js');
const wrapAsync= require('../public/utils/wrapAsync.js');
const ExpressError= require('../public/js/ExpressError.js');
const { listingSchema }= require('../schema.js');
const { isLoggedIn }= require("../middleware/authentication.js");

//validation middleware
const ValidateListing=  (req, res, next)=>{
        let {error}= listingSchema.validate(req.body);
        if(error){
            let errMsg= error.details.map(el=> el.message).join(",");
            throw new ExpressError(400, errMsg);
        } else {
            next();
        }
}

//index route to show all listings
router.get("/", wrapAsync(async (req, res)=>{
    const allListings= await Listing.find({});
    //console.log(allListings);
    res.render("listings/index.ejs", {allListings});
}));

//send info. to create a listing
router.get("/new",isLoggedIn, wrapAsync(async (req, res)=>{
    res.render("listings/new.ejs");
}));

//edit
router.get("/:id/edit", isLoggedIn, wrapAsync(async(req, res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id);
    if(!listing){
        req.flash("error", ("listing not found"));
        return res.redirect("/listings");
    }
    res.render("/edit.ejs", { listing })
}));

//show route to show a single listing
router.get("/:id", wrapAsync(async (req, res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id).populate("reviews");
    if(!listing){
        req.flash("error", ("listing not found"));
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", {listing});
}));

//create/add new listing
router.post("/", ValidateListing, isLoggedIn, wrapAsync(async (req, res, next)=>{
        const newListing= new Listing(req.body.listing);
        await newListing.save();
        req.flash("success", "New Listing created");
        // console.log("5. LISTING SAVED TO MONGODB");
        res.redirect("/listings");
    })
);

//update route
router.put("/:id",ValidateListing, isLoggedIn, wrapAsync(async(req, res)=>{
    let { id }= req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    req.flash("success", "Listing Updated");
    res.redirect(`/listings/${id}`);
}));

//delete route
router.delete("/:id", isLoggedIn, wrapAsync(async (req, res)=>{
    let { id }= req.params;
    let deletedItem= await Listing.findByIdAndDelete(id);
    console.warn(`Deleted item: ${deletedItem}`);
    req.flash("success", "Listing Deleted");
    res.redirect(`/listings`);
}));

module.exports = router;