const mongoose = require("mongoose");
const _plm = require("passport-local-mongoose");
const passportLocalMongoose = _plm && _plm.default ? _plm.default : _plm;

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, lowercase: true, trim: true },
    hash: String,   // REQUIRED
    salt: String    // REQUIRED
  },
  { timestamps: true }
);

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
