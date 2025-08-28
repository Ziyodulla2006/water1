const pool=require("../config/db")
const { updateCustomer } = require("./customer.controller")

const addRegion=async (req,res)=>{
    try {
        const {name}=req.body
        const newRegions=await pool.query(
           `
           INSERT INTO district(name)
           VALUES ($1) RETURNING *
           ` ,
           [name]
        )

        console.log(newRegions.rows)
        res.status(201).send({message:"New Region added", data: newRegions.rows[0]})
    } catch (error) {
        console.log(error);
    res.status(500).send({ error: error });
    }
}

const getRegion=async (req,res)=>{
    try {
        const result= await pool.query(` SELECT * FROM district`)
        res.status(200).send(result.rows)
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

const getRegionById=async (req,res)=>{
    try {
        const {id}=req.params
        const result=await pool.query(`SELECT * FROM district WHERE id=$1 `,[id])
        if(result.rows.length==0){
            return res.status(404).send({message:"Regions not found"})
        }
        res.status(200).send(result.rows[0])

    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

const updateRegion=async (req,res)=>{
    try {
        const {id}=req.params
        const {name}=req.body
    
        const result=await pool.query(`
            UPDATE district SET name=$1 WHERE id=$2 RETURNING *
            `,[name,id])
    
        if(result.rows.length==0){
            return res.status(404).send({message:"Region not found"})
        }
    
        res.status(200).send(result.rows[0])
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

const deleteRegion= async (req,res)=>{
    try {
        const {id}=req.params

        const result=await pool.query(
            `DELETE FROM district WHERE id=$1 RETURNING *`,
            [id]
        )
        if(result.rows.length==0){
            return res.status(404).send({message:"Region not found"})
        }

        res.status(200).send({message:"Region Deleted"})
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

module.exports={
    addRegion,
    getRegion,
    getRegionById,
    updateRegion,
    deleteRegion
}