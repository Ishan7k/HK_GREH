//MVC FRAMEWORK
const User = require("../models/user");

//form dikhao
module.exports.renderSignupForm = (req,res) => {
    res.render("users/signup.ejs");
};

//signup
module.exports.signup = async(req,res) => { 
    try {
        let {username, email, password} = req.body; //get route wala data lia
        const newUser = new User({email, username}); //created new user
        const registeredUser = await User.register(newUser, password); //register kia mongodb
        console.log(registeredUser); //printd user
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", "Welcome to Greh"); //flash msg
            res.redirect("/listings"); //wapas listings pr aao
        });
    } catch(e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

//login render
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

//login
module.exports.login =async (req,res) => {
        req.flash("success", "Welcome back to Greh!!");
        let redirectUrl = res.locals.redirectUrl || "/listings"; //agr redirecting route hai to waaha jao...wrna normal login hai to listings pr redirect kro
        res.redirect(redirectUrl);
};

//logout
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if(err){// error ko takle kro
            return next(err);
        }
        req.flash("success", "you are logged out!");
        res.redirect("/listings"); //logout hone ke baad wapas listings pr
    });
}