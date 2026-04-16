//ENVIRONMENT VARIABLE - dot.env 
if (process.env.NODE_ENV != "production") {
    require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path= require("path"); // for ejs rendering
const methodOverride= require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js"); //- Provides a structured way to send error responses from your Express routes or middleware
const session = require("express-session");//session huhh
const { MongoStore }= require("connect-mongo"); //session cache data cookies sb ATLAS se sync
const flash = require("connect-flash");// flashing huhh msg
//Authentication
const passport = require("passport"); // engine
const LocalStrategy = require("passport-local"); //strategy
const User = require("./models/user.js"); //workplace

//Routers Requiring
const listingRouter = require("./routes/listing.js"); //listing ka address ------Express Router!! CRUD oprn on listings and surrounding addresses
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/Greh"; // db name is greh and making it url available 
//Atlas pr deploy
const dbUrl = process.env.ATLAS_DBURL; //ATLAS DATABASE OVER INTERNET CLOUD

main()
    .then(() => {
        console.log("connected to DB"); //database connected
    })
    .catch(err => {
        console.log(err); //error aae to
    });

async function main() {
    await mongoose.connect(dbUrl);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // view render ho rha
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public"))); //css style ko include kia public folder se

//Session on ATLAS
const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: "mysupersecretcode",
    },
    touchAfter: 24*3600, //sec in a day
});

store.on("error", () => {
    console.log("ERROR in mongo session store", err);
});

//Local sesion store
const sessionOptions ={
    store,
    secret: "mysupersecretcode",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() +7*24*60*60*1000,
        maxAge: 7*24*60*60*1000,
        httpOnly: true,
    },
};

// app.get("/", (req,res) => {
//     res.send("Hare krishna");
// });

app.use(session(sessionOptions));
app.use(flash());
//session always used before passport(AUthentication) as hum barr barr login thodi krenge...hamara session data store hona chaiye
app.use(passport.initialize()); //passport use krke authentication chalu
app.use(passport.session()); // session store kr rhe jissse multiple pages pr login na krna pde
passport.use(new LocalStrategy(User.authenticate())); // use static authenticate method of model in LocalStrategy
passport.serializeUser(User.serializeUser()); //to store data model for passport session support
passport.deserializeUser(User.deserializeUser()); //to unstore data model for passport session support

app.use((req, res, next) => { //middleware to flash success msg on adding listing property
    res.locals.success = req.flash("success"); //response of flash
    res.locals.error = req.flash("error"); //response of flash
    res.locals.currUser = req.user; //store current user data
    next();
});

// app.get("/demouser", async (req,res) => {
//     let fakeUser = new User({ //making user credentials
//         email: "hk@gmail.com",
//         username: "hk_delta2.O",
//     });
//     //registering the user
//     let registeredUser = await User.register(fakeUser, "helloworld"); //User.register(username, "password")
//     res.send(registeredUser);
// });

//Adding Routers
app.use("/listings", listingRouter);  //expressRouter req listings
app.use("/listings/:id/reviews", reviewRouter); ////expressRouter req reviews
app.use("/", userRouter);

app.all("/:anything", (req, res, next) => { // local host ke aage jo bhi likha usse handke kr dega....wont result in null..or error
    next(new ExpressError(404, "Page not found!!"));
});

app.use((err, req, res, next) => {
    let {statusCode=500, message="sth went wrong!!"} = err;
    res.status(statusCode).render("error.ejs", {message}); //error page called with the msg
    //res.status(statusCode).send(message);
});

app.listen(8080, () => {
    console.log("server is listening to port 8080");
}); // port chosen




//multer, .env, cloudinary , geocoding, geojson