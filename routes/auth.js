import express from "express";
import passport from "passport";
import User from "../models/User.js";

const router = express.Router();

router.get("/register",(req,res)=>{
    res.render("register");
});

router.post("/register",async(req,res)=>{
    const user = new User({username:req.body.username});
    await User.register(user,req.body.password);
    res.redirect("/login");
});

router.get("/login",(req,res)=>{
    res.render("login");
});

router.post("/login",
passport.authenticate("local",{
    successRedirect:"/books",
    failureRedirect:"/login"
}));

router.get("/logout",(req,res)=>{
    req.logout(()=>{
        res.redirect("/login");
    });
});

export default router;