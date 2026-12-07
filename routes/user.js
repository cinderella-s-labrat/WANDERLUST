const express = require("express");
const router = express.Router();
const User= require("../models/user.js");
const wrapAsync = require("../public/utils/wrapAsync.js");
const passport= require("passport");
const { saveRedirectUrl } = require("../middleware/authentication.js");
const userController= require("../controllers/users.js");
//sign up routes

router
    .route("/signup")
    .get(userController.signupFormRenderer)
    .post(wrapAsync(userController.signupUser));

router
    .route("/login")
    .get(userController.loginFormRenderer)
    .post(saveRedirectUrl, passport.authenticate("local", { failureRedirect: "/login", failureFlash: true}), userController.loginUser);

//sign up page renderer
// router.get("/signup", userController.signupFormRenderer);

//signing up as a new user route
// router.post("/signup", wrapAsync(userController.signupUser));


//login route

//login page renderer
// router.get("/login", userController.loginFormRenderer);

//logging in route
// router.post("/login",saveRedirectUrl, passport.authenticate("local", { failureRedirect: "/login", failureFlash: true}), userController.loginUser);

//log out
router.get("/logout", userController.logoutUser);

module.exports=router;