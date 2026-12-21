import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";
const sql = neon(process.env.DATABASE_URL);
for (const s of readFileSync("schema.sql", "utf8").split(";").filter((s) => s.trim()))
  await sql.query(s);
console.log("Database ready");
