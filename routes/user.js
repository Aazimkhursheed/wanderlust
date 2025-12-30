const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js");

const user = require("../models/user.js");

router.route("/signup")
.get(userController.renderSignupForm)
.post(wrapAsync(userController.signup));

router.route("/login")
.get(userController.renderLoginForm);


router.post("/auth", (req, res, next) => {
  console.log("STEP 1: entering /auth route");
  next();
},
(req, res, next) => {
  console.log("STEP 2: before passport.authenticate");
  next();
},
saveRedirectUrl,
passport.authenticate("local", {
  failureRedirect: "/login",
  failureFlash: true,
}),
userController.login
);

router.get("/logout", userController.logout);

module.exports = router;