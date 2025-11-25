import passport from "passport";
import { Router } from "express";
const route=Router();

route.get("/google",passport.authenticate("google",{scope:["profile","email"]}));

route.get("/google/callback",passport.authenticate("google",
    {successRedirect:"http://localhost:5173",
    failureRedirect:"http://localhost:5173/login"}
))

route.get("/logout",(req,res)=>{
    req.logout((err)=>{
        if(err) return next(err);
        res.redirect("http://localhost:5173/login");
    });
});

route.get("/current_user",(req,res)=>{
    res.status(200).send(req.user);
    console.log("Current User:",req.user);
});

export default route;