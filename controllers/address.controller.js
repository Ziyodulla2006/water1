const pool = require("../config/db");
const DeviceDetector = require('node-device-detector');
const DeviceHelper = require('node-device-detector/helper');


const detector = new DeviceDetector({
    clientIndexes: true,
    deviceIndexes: true,
    osIndexes: true,
    deviceAliasCode: false,
    deviceTrusted: false,
    deviceInfo: false,
    maxUserAgentSize: 500,
  });

const addAddress = async (req, res) => {
  try {
    const { name, address, location, customer_id,district_id} = req.body;

    const newAddress = await pool.query(
      `
      INSERT INTO address (name, address, location,customer_id,district_id)
      VALUES ($1, $2, $3,$4,$5) RETURNING *
      `,
      [name, address, location,customer_id,district_id]
    );
    console.log(newAddress.rows);
    res.status(201).send({
      message: "New Address added",
      data: newAddress.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

const getAllAddress = async (req, res) => {
  try {
    const userAgent=req.headers["user-agent"]
    console.log(userAgent)
    const natija=detector.detect(userAgent)
    console.log(natija)
    console.log(DeviceHelper.isAndroid(natija))
    console.log(DeviceHelper.isBrowser(natija))
    console.log(DeviceHelper.isDesktop(natija))

    const result = await pool.query(
      `
      SELECT * FROM address
      `
    );
    res.status(200).send({
      message: "All Address",
      data: result.rows,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

const getAddressByID = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `
      SELECT * FROM address WHERE id = $1
      `,
      [id]
    );

    res.status(200).send({
      message: " Address",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

const deleteAddressByID = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `
      DELETE FROM address WHERE id = $1
      `,
      [id]
    );

    res.status(200).send({
      message: " Address deleted",
      data: id,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

const updateAddress = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, address, location } = req.body;

    const result= await pool.query(
      `
      UPDATE address set name = $1, address=$2, location=$3
      WHERE id = $4 RETURNING *
      `,
      [name, address, location, id]
    );
    res.status(201).send({
      message: "Address updates",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

module.exports = {
addAddress,
getAddressByID,
getAllAddress,
updateAddress,
deleteAddressByID
};
