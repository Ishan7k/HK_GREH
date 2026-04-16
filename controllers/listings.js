//CONTROLLER BHAISAHAB- CONTROLS LISTING
const Listing = require("../models/listing");
//MAP- MAPBOX & GEOCODING REQUIRING OF SERVICES
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

//INDEX ROUTE CONTROL
module.exports.index = async (req, res) => { // /lisitng aane prmkya req res honge
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
};

//NEW LISTING
module.exports.renderNewForm = (req, res) => {    
    res.render("listings/new.ejs");
};

//SHOW LISTING 
module.exports.showListings = async (req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id)
    .populate({
        path: "reviews",
        populate: {
            path: "author",
        },
    }) //reviews bhi aaega
    .populate("owner"); //uska owner ka data bhi aaega

    //error flash agr listing present nhi
    if(!listing)
    {
        req.flash("error", "Listing you have requested doesn't exist!"); //flasing msg
        return res.redirect("/listings"); //lyuli exist nhi krti to chup chap main page pr jao showing all listings
    }
    console.log(listing);
    res.render("listings/show.ejs", {listing});
};

//create
module.exports.createListing = async (req,res,next) => {
    let response = await geocodingClient
        .forwardGeocode({
            query: req.body.listing.location,
            limit: 1,
        })
        .send();

    let url = req.file.path;
    let filename = req.file.filename;

    const newListing= new Listing(req.body.listing);
    newListing.owner = req.user._id; //new liating ke owner me current listing ki id store kr rhe
    newListing.image = {url, filename}; //ab jo file add ho rhi hai uska sb add ho jaega

    newListing.geometry = response.body.features[0].geometry;

    let savedListing= await newListing.save();
    console.log(savedListing);
    req.flash("success", "New Listing Created!"); //flasing msg
    res.redirect("/listings"); //redirecting to views-listing.js
};

//edit
module.exports.renderEditForm= async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    //error flash agr listing present nhi
    if(!listing)
    {
        req.flash("error", "Listing you have requested doesn't exist!"); //flasing msg
        return res.redirect("/listings"); //lyuli exist nhi krti to chup chap main page pr jao showing all listings
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

//update
module.exports.updateListing= async (req, res) => {
    
    let { id } = req.params;
    let listing= await Listing.findByIdAndUpdate(id, {...req.body.listing});

    //AGR NEW IMG UPLOAD KR RHE TBHI
    if(typeof req.file !== "undefined") { // file exist krti hai
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename};
        await listing.save();
    }
    req.flash("success", "Listing Updated!"); //flasing msg
    res.redirect(`/listings/${id}`);
};

//delete
module.exports.destroyListing = async (req,res) => {
    let { id } = req.params;
    let deletedListing= await Listing.findByIdAndDelete(id);

    if (!deletedListing) {
        req.flash("error", "Listing not found or already deleted!");
        return res.redirect("/listings");   // ✅ return stops further code
    }

    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");

};