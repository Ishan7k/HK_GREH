const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: { //v1
        type: String,
        required: true, // variables bna rhe n this one is req mandatory
        unique: true
    },
    description: String, //v2
    image: {
        //cloud pr store kr rhe to ab mongo ko bhi details store kra rhe url aur name
        url: String,
        filename: String, 
},
    price: Number, //v3
    location: String, //v5
    country: [String], //v6
    reviews: [ //reviews bhi lelo
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: { //only owner of particular listing will be able to perform CRUD oprn on it 
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    geometry: {
        type: {
            type: String, // Don't do `{ location: { type: String } }`
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true,
        },
        coordinates: {
            type: [Number],
            required: true,
        },
    },
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing) {
        await Review.deleteMany({_id: { $in: listing.reviews}});
    }
});

const Listing = mongoose.model("Listing", listingSchema); //we have created a model Listing
module.exports = Listing; //now we will export the model Listning