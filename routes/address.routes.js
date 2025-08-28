const {
  addAddress,
  getAddressByID,
  getAllAddress,
  updateAddress,
  deleteAddressByID,
} = require("../controllers/address.controller");

const router=require("express").Router()

router.post("/",addAddress)
router.get("/",getAllAddress)
router.get("/:id",getAddressByID)
router.patch("/:id",updateAddress)
router.delete("/:id",deleteAddressByID)

module.exports=router
