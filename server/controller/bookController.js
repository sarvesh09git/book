const book=require("../model/book");


const handleBookController=async(req,res)=>{
    try{
        const data=req.body;
        console.log(data);

        if(!data.Booktitle || !data.Bookauthor || !data.price){
            return res.status(400).json ({Message:"All fields are required",Success:false})
            
        }


        const bookdata=await book.insertOne(data);

        if(bookdata){
         return res.status(200).json({Message:"Data added successfully",Success:true})
        }

    }catch(err){
     console.log(err);
     return res.status(500).json({Message:err.Message,Success:false})

     
    }

    
}

//booklist

const handleBookListController=async(req,res)=>{
    try{
        const booklist=await book.find({});

        if(booklist){
            return res.status(200).json({Message:"Data get successfully",
                Success:true,
                booklist:booklist,
                TotalCount:booklist.length})
        }
    }catch(err){
        console.log(err);
        
    }
}

//book delete
const handleBookDeleteController=async (req,res)=>{
    try{
        const data=req.body;

        const bookdeleted=await book.deleteOne({_id:data.id})

        if(bookdeleted.acknowledged){
            return res.status(200).json({Message:"Data added successfully",Success:true})
        }
    }catch(err){
        return res.status(500).json({Message:err.message,Success:false})
    }
}


//book update


const handleBookupdateController=async(req,res)=>{
    try{
        const data=req.body;
        console.log(data);
        
        const updated= await book.updateOne({_id:data.id},{$set:data});


        if(updated){
            return res.status(200).json({Message:"Data Updated Sucessfully",Success:true})
        }

    }catch(err){
        return res.status(500).json ({Message:err.message,Success:false})
    }
}












module.exports={handleBookController,handleBookListController,handleBookDeleteController,handleBookupdateController};