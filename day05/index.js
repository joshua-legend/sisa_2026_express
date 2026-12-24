import Database from "better-sqlite3";
import "dotenv/config";

const app = process.env.APP_NAME;
const dbPath = process.env.DB_PATH;
const db = new Database(dbPath);
db.exec(`
    create table users(
        id integer primary key,
        name text not null
    );
`);
