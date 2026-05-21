// const databaseConnection = require("./database");


// databaseConnection();




const express=require("express");

const databaseConnection=require("./database");
const router = require("./routes/bookroutes");
const cors=require("cors")


const  port=process.env.port || 9000;

const app=express();

databaseConnection();

app.use(express.json())
app.use(cors())


app.get("/", (req,res)=>{
    res.send("working")

})


app.use("/book",router)

app.listen(port,()=>{
    console.log(`app  is listening on port ${port}`);
})