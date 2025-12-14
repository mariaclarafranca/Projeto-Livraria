import { Pool } from "pg";

const url = "postgresql://neondb_owner:npg_ekd6p9SYEnvb@ep-hidden-frog-acv89mo7-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require";

const database = new Pool({
  connectionString: url,
});

export default database;