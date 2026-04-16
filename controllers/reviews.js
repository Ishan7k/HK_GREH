const Listing = require("../models/listing");
const Review = require("../models/review");

//create control
module.exports.createReview = async (req,res) => {
    //console.log(req.params.id);
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author= req.user._id;
    console.log(newReview);
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    req.flash("success", "New Review Created!"); //flasing msg
    res.redirect(`/listings/${listing._id}`);
};

//delete control
module.exports.destroyReview = async (req,res) => {
        let { id, reviewId } = req.params;

        await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
        await Review.findByIdAndDelete(reviewId);
        req.flash("success", "Review Deleted!"); //flasing msg
        // Redirect back to the listing page
        res.redirect(`/listings/${id}`);

};