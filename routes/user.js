const express = require("express");
const router = express.Router();
const User = require("../models/user.js"); //data save hoga na user ka mongodb me
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js");

//ROUTER.ROUTE~ COMBINING MULTIPLE REQUESTS

router
    .route("/signup")
    //seding signup req to server
    .get(userController.renderSignupForm)
    //registering user using signup data
    .post(wrapAsync(userController.signup));

router
    .route("/login")
    //user login
    .get(userController.renderLoginForm)
    //passport saving authentication
    .post(
    saveRedirectUrl, //bhaisahab ye routes save kr lega before login...jisse after login direct redirect krde uss route pr
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    userController.login
);

//logout handle
router.get("/logout", userController.logout);

module.exports = router;

