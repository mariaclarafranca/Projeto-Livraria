import { Pool } from "pg";

const url = process.env.DATABASE_URL;

const database = new Pool({
  connectionString: url,
});

export default database;