const mongoose = require("mongoose");
const Schema = mongoose.Schema;

//saare user authentication ke kaam krega automatic-
//Passport-Local Mongoose(PLM) will add a username, hash and salt field to store the username, the hashed password and the salt value, & some methods to your Schema.
const passportLocalMongoose = require("passport-local-mongoose").default; 
// console.log(typeof passportLocalMongoose); // should print "function"

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    }, //bs email de rhe...baaki PLM automatic bna dega
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);