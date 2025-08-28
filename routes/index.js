
const router=require("express").Router()
const customerRouter=require("../routes/customer.routes")
const regionRouter=require("../routes/region.routes")
const water_productsRouter=require("../routes/water_products.routes")
const addressRouter=require("../routes/address.routes")
const delivery_staffRouter=require("../routes/delivery_staff.routes")

router.use("/waterProducts",water_productsRouter)
router.use("/customers",customerRouter)
router.use("/regions",regionRouter)
router.use("/address",addressRouter)
router.use("/delivery_staff",delivery_staffRouter)

module.exports=router