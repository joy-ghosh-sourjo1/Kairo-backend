import "dotenv/config"
import {Pool} from "pg"

import pg from 'pg';
pg.types.setTypeParser(1082, (value) => value);

const pool = new Pool({
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    host:process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database:process.env.DATABASE,
    ssl: { rejectUnauthorized: false },
})

export default pool;