const express = require("express");
const router = express.Router();
const Listing= require('../models/listing.js');
const wrapAsync= require('../public/utils/wrapAsync.js');
const multer= require('multer');
const { storage }= require('../cloudConfig.js');
const upload= multer({ storage });
const ExpressError= require('../public/js/ExpressError.js');
const { listingSchema }= require('../schema.js');
const { isLoggedIn, isAuthorized, ValidateListing }= require("../middleware/authentication.js");
const listingController= require('../controllers/listings.js');

//index, create listing route
router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        upload.single('listing[image]'),
        ValidateListing,
        wrapAsync(listingController.createListing),
    );

//send info. to create a listing
router.get("/new",isLoggedIn, wrapAsync(listingController.renderNewForm));

//show, update, delete route for a particular listing
router
    .route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(upload.single('listing[image]'), ValidateListing, isLoggedIn, isAuthorized, wrapAsync(listingController.updateListing))
    .delete( isLoggedIn, isAuthorized, wrapAsync(listingController.destroyListing));


//index route to show all listings
// router.get("/", wrapAsync(listingController.index));

//send info. to create a listing
// router.get("/new",isLoggedIn, wrapAsync(listingController.renderNewForm));

//edit
router.get("/:id/edit", isLoggedIn, isAuthorized, wrapAsync(listingController.editform));

//show route to show a single listing
//redirects you to a particular listing
// router.get("/:id", wrapAsync(listingController.showListing));

//create/add new listing
// router.post("/", ValidateListing, isLoggedIn, wrapAsync(listingController.createListing));

//update route
// router.put("/:id",ValidateListing, isLoggedIn, isAuthorized, wrapAsync(listingController.updateListing));

//delete route
// router.delete("/:id", isLoggedIn, isAuthorized, wrapAsync(listingController.destroyListing));

module.exports = router;