const { Pool } = require("pg");
require("dotenv").config({ path: "./config/config.env" });

const pool = new Pool({
  user: 'products',         
  host: 'localhost',
  database: 'productApi_db',   
  password: 'abdtest', 
  port: 5433,
});

module.exports = pool;