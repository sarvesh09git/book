const mongoose=require("mongoose");




async function databaseConnection() {
    await mongoose.connect("mongodb+srv://shidodkarsarvesh_db_user:imoj7WHMPuC8c6Vr@cluster0.pnlbd5u.mongodb.net/?appName=Cluster0")

    .then(()=>{
        console.log("Database connect sucessfuly");
        
    }).catch((err)=>{
        console.log(err);
        
    })
}


module.exports=databaseConnection;