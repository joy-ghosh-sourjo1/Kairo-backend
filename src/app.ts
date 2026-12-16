import express from "express";
import dotenv from "dotenv";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import  pool  from "./config/db.js";
dotenv.config();
const app = express();

const pgSession = connectPgSimple(session)

app.use(
    session({
        store: new pgSession ({ 
            pool: pool,
            tableName: "session"
        }),
        secret: String(process.env.SESSION_SECRET),
        resave: false,
        saveUninitialized: false,
        
        cookie:{
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 1000 * 60 * 30, // 30 minutes
    }
}))

app.use(express.json());

export default app;