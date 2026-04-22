const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "marketplace_db",
  password: "Afiladavi17",
  port: 5432,
});

module.exports = pool;