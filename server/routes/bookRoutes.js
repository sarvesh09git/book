



const express = require("express");
const {handleBookController, handleBookListController, handleBookDeleteController, handleBookupdateController}=require("../controller/bookController");
const router = express.Router();

router.get("/", (req, res) => {
    res.send("Router is working");
});






router.post("/addbook",handleBookController)



router.get("/addlist",handleBookListController)


router.delete("/delete",handleBookDeleteController)


router.put("/update",handleBookupdateController)
module.exports=router;
