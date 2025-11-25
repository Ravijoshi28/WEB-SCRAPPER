import e from "express";
import env from "dotenv";
import cors from "cors";
import session from "express-session";
import passport from "passport";
import authRoute from "./src/routes/auth.routes.js";
import "./src/middleware/passport.js";

const app=e();
env.config();
const port=process.env.port;
const key=process.env.key;

app.use(e.json());

app.use(session({
  secret: process.env.SESSION_SECRET || "dev_secret_change_me",
  resave: false,
  saveUninitialized: false,
  cookie: {
    // local http: secure false; set true only when using https
    secure: false,
    // LAX works well for OAuth on same-site-ish flows
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  }
}));

app.use(passport.initialize());
app.use(passport.session());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


app.use("/auth",authRoute);

app.listen(port,()=>{
   console.log("done")
    console.log(`Server is running on port ${port}`);
})
