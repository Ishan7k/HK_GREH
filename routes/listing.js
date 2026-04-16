//EXPRESS ROUTER FOR LISTINGS!! -------------------->

const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
// const ExpressError = require("../utils/ExpressError.js"); //- Provides a structured way to send error responses from your Express routes or middleware
// const { listingSchema } = require("../schema.js");
const Listing = require("../models/listing.js"); //listing jo manae listing.js me usko bula rhe
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js"); //middleware made to handle logged in session for CRUD oprn

//MVC - ka controller...will control listing routes
const listingController = require("../controllers/listings.js");

//MULTER ~ MVC INSTALL KIA- FOR PROPER FILE UPLOAD AND BACKEND READ
const multer  = require('multer');

//CLOUD STORAGE- CLOUDINARY KI REQ
const {storage} = require("../cloudConfig.js"); 
const upload = multer({storage});//files jakr cloud me store hogi

//ROUTER.ROUTE ~ saare same routes wale sath me aa jaenge
router
    .route("/")
    .get(wrapAsync(listingController.index)) //index route
    .post( //create route
        isLoggedIn, //CHECK FOR USER LOGIN
        upload.single("listing[image]"),// MULTER BACKEND PR LE JAEGA CLOUD
        validateListing, //VALIDATION
        wrapAsync(listingController.createListing) //CREATE PROCESS CHALU
    );

// new route
router.get("/new", isLoggedIn, listingController.renderNewForm);
    
//UPDATE ROUTE
router
    .route("/:id")
    //show route - iske baad ke saare routes id me search honge
    .get(wrapAsync(listingController.showListings)) 
    //update route
    .put(
    isLoggedIn, 
    isOwner, // owner hona chaiye tbhi update krne dega
    upload.single("listing[image]"),// MULTER BACKEND PR LE JAEGA CLOUD
    validateListing, 
    wrapAsync(listingController.updateListing))
    //Delete route
    .delete(
        isLoggedIn, 
        isOwner,
        wrapAsync(listingController.destroyListing)
    );

//edit route
router.get(
    "/:id/edit", 
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm));

module.exports = router;