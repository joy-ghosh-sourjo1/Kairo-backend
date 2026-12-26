import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import pool from "./db.js"


const pgSession = connectPgSimple(session);
export const sessionMiddleware = session({
    store: new pgSession ({ 
        pool: pool,
        tableName: "session",
        createTableIfMissing: true,
    }),
    secret: String(process.env.SESSION_SECRET),
    resave: false,
    saveUninitialized: false,
    
    cookie:{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",    
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    }
})