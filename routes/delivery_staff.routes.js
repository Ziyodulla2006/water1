const {addDeliveryStaff,getDeliveryStaff,getDeliveryStaffById} = require("../controllers/delivery_staff.controller")

const router=require("express").Router()

router.post("/",addDeliveryStaff)
router.get("/",getDeliveryStaff)
router.get("/:id",getDeliveryStaffById)


module.exports=router