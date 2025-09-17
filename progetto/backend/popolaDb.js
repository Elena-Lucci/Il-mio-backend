import db from './db.js';

async function start() {
  try {
    await db.tx(async t => {
      await t.none(`
        drop table if exists users;
        create table users (
          id serial primary key,
          username text not null,
          password text not null,
          token text
        );
      `);

      await t.none(
        `insert into users (username, password) values ($1, $2);`,
        ['Elena', '12345']
      );
    });

    console.log("Operazione completata");
  } catch (err) {
    console.error("Errore:", err);
  }
}

start().catch(error => console.error("Errore async:", error));
