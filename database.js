import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USER || "admin",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "tarefasdb",
  password: process.env.DB_PASS || "admin",
  port: process.env.DB_PORT || 5432,
});

export default pool;