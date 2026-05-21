const mongoose=require("mongoose");



const bookschema=new mongoose.Schema({
    Booktitle:{
        type:String,
        required:true
    },

     Bookauthor:{
        type:String,
        required:true
    },

     price:{
        type:Number,
        required:true
    },

     Publishdate:{
        type:Date,
        required:false
    },

     Bookdiscription:{
        type:String,
        required:false
    },
}, {timestamps:true})

const book= mongoose.model("book",bookschema);

module.exports=book;