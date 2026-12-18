import app from "./app.js";
import dotenv from "dotenv"
dotenv.config()

const port = process.env.PORT;

app.get("/", (_req, res)=>{
    res.status(200).json({message: "Server is running"})
})

app.listen(port, ()=>{
    console.log(`Server is running ${port}`)
})

