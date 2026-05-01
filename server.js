import express from "express";
import mongoose from "mongoose";
import session from "express-session";
import passport from "passport";
import LocalStrategy from "passport-local";
import methodOverride from "method-override";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const app = express();

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"));

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use("/", (await import("./routes/auth.js")).default);
app.use("/books", (await import("./routes/books.js")).default);

app.listen(process.env.PORT,()=>{
    console.log("Server Running");
});