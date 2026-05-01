import mongoose from "mongoose";
import passportLocalMongoosePkg from "passport-local-mongoose";

const passportLocalMongoose =
  passportLocalMongoosePkg.default || passportLocalMongoosePkg;

const userSchema = new mongoose.Schema({});

userSchema.plugin(passportLocalMongoose);

const User = mongoose.model("User", userSchema);

export default User;