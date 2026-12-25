import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 3 });
let ready;

// Creates the table on first use, so there is no separate migration step.
export async function query(sql, params) {
  ready ??= pool.query(`
    CREATE TABLE IF NOT EXISTS activities (
      id        SERIAL PRIMARY KEY,
      device_id TEXT NOT NULL,
      day       DATE NOT NULL,
      type      TEXT NOT NULL,
      minutes   INT NOT NULL CHECK (minutes >= 0),
      calories  INT NOT NULL CHECK (calories >= 0),
      steps     INT NOT NULL CHECK (steps >= 0)
    )`).catch((e) => { ready = undefined; throw e; });
  await ready;
  return pool.query(sql, params);
}
