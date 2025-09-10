import pgPromise from "pg-promise";

const db = pgPromise({})("postgres://postgres:PuzzoBestia@localhost:5432/pianeti");

export default db