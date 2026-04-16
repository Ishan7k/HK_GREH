const Listing = require("./models/listing");
const Review = require("./models/review");

const ExpressError = require("./utils/ExpressError.js"); //- Provides a structured way to send error responses from your Express routes or middleware
const { listingSchema, reviewSchema } = require("./schema.js");


module.exports.isLoggedIn = (req,res,next) => {
    //console.log(req.user);
    if(!req.isAuthenticated()) { // agr logged-in nhi hai to new route wali listing nhi khulegi
        req.session.redirectUrl = req.originalUrl; //jaise add lisitng pr the...needed login to tb kaam aaega...wapas listings home page pr nhi jaenge...we will go to add listings wala hi
        req.flash("error", "you must be logged in to create listing!");
        return res.redirect("/login"); //pehle bolega ki login kro
    }
    next();
};

//jaise add lisitng pr the...needed login to tb kaam aaega...wapas listings home page pr nhi jaenge...we will go to add listings wala hi
//so waise redirects ko handle krne ke lie middleware hai ye
//bhaisahab ye routes save kr lega before login...jisse after login direct redirect krde uss route pr
module.exports.saveRedirectUrl = (req, res, next) => {
    if(req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

//middleware authorization login edits delete etc CRUD assign ke lie
module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of this listing");
        return res.redirect('/listings/${id}');
    }
    next();
};

//VALIDATION FOR SCHEMA FN USING JOI NPM
module.exports.validateListing = (req,res,next) => {
    let {error} = listingSchema.validate(req.body); //USED JOI NPM FOR VALIDATION AND SCHEMA LIKE HANDLING OF ERROR
    
    if(error) //jb body ke andar data listing na ho to handle ho jaega
    {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else
    {
        next();
    }
};

//VALIDATION FOR Review SCHEMA FN USING JOI NPM
module.exports.validateReview = (req,res,next) => {
    let {error} = reviewSchema.validate(req.body); //USED JOI NPM FOR VALIDATION AND SCHEMA LIKE HANDLING OF ERROR
    
    if(error) //jb body ke andar data listing na ho to handle ho jaega
    {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else
    {
        next();
    }
};

//middleware authorization review edits delete etc CRUD assign ke lie
module.exports.isReviewAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the author of this review");
        return res.redirect('/listings/${id}');
    }
    next();
};