const pool = require("../config/db")

const addDeliveryStaff= async (req,res)=>{
    try {
        const {name,phone,vehicle_number,district_id}=req.body
        const result=await pool.query(
            `
            INSERT INTO delivery_staff(name,phone,vehicle_number,district_id)
            VALUES ($1,$2,$3,$4) RETURNING *
            `,
            [name,phone,vehicle_number,district_id]
        )

        console.log(result.rows)
        res.status(201).send({message:"New Delivery Staff added",
            data: result.rows[0]
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

const getDeliveryStaff= async (req,res)=>{
    try {
        const result=await pool.query(`SELECT * FROM delivery_staff`)
        res.status(200).send(result.rows)
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

const getDeliveryStaffById=async (req,res)=>{
    try {
        const {id}=req.params
        const result=await pool.query(
            `
            SELECT * FROM delivery_staff WHERE id=$1
            `,
            [id]
        )

        res.status(200).send({
            message:"Delivery Staff",
            data:result.rows[0]
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

module.exports={
    addDeliveryStaff,
    getDeliveryStaff,
    getDeliveryStaffById
}