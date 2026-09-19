const express= require('express');
const app= express();
const mongoose= require('mongoose');
const listingsRouter = require("./routes/listings.js");
const path= require('path');
const methodOverride= require('method-override');
const ejsMate= require('ejs-mate');
const ExpressError= require('./public/js/ExpressError.js');
const session= require('express-session');
const flash= require('connect-flash');
const reviewsRouter = require('./routes/reviews.js');
const passport= require("passport");
const localStrategy= require("passport-local");
const User= require("./models/user.js");
const userRouter= require("./routes/user.js")

//db name wanderlust
const MONGO_URI= "mongodb://127.0.0.1:27017/Wanderlust";

main()
    .then(()=> {
        console.log("Connected to MongoDB")
    })
    .catch((err)=>{
        console.log(err);
    });

async function main(){
    await mongoose.connect(MONGO_URI);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

const sessionOptions={
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
};


app.get("/", (req, res)=>{
    res.send("Hi, I am root");
});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session()); 
passport.use(new localStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next)=>{
    res.locals.success =  req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

// //registering a user
// app.get("/demoUser", async(req, res)=>{
//     let fakeUser= new User({
//         email: "student@gmail.com",
//         username: "first-student"
//     });
//     let registeredUser= await User.register(fakeUser, "helloWorld");
//     res.send(registeredUser);
// });

app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", userRouter);

//error handling section

//error handling for invalid routes
app.all("/*splat", (req, res, next)=> {
    next (new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next)=>{
    let {statusCode= 500, message= "Something went wrong"}= err;
    res.status(statusCode).render("error.ejs", {message});
});

app.listen(8080, ()=>{
    console.log('Server is running on port 8080');
});