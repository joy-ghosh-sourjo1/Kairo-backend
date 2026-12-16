import app from "./app.js";
import dotenv from "dotenv"
dotenv.config()

const port = process.env.PORT;

app.get("/", (req, res)=>{
    res.send("Fuck you nigga")
})

app.listen(port, ()=>{
    console.log(`Server is running ${port}`)
})

