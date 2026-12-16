import pool from "./db.js";

pool.query('SELECT NOW()', (err, res)=>{
    if(err){
        console.error("Connection Faild", err)
    } else {
        console.log("Connection Successful", res.rows[0])
    }
})