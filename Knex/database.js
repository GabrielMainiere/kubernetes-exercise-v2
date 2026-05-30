import knex from 'knex';

const connection = process.env.DB_URL
    ? process.env.DB_URL
    : {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT || 5432),
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || 'postgres',
        database: process.env.DB_NAME || 'postgres'
    };

const db = knex({
    client: 'pg',
    connection,
    pool: {
        min: 1,
        max: 10
    }
});

export default db;