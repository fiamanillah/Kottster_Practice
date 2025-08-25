import { KnexPgAdapter } from '@kottster/server';
import knex from 'knex';

/**
 * Learn more at https://knexjs.org/guide/#configuration-options
 */
const client = knex({
  client: 'pg',
  connection: {
    host: '103.161.9.29',
    port: 4565,
    user: 'test',
    password: 'test',
    database: 'test',
  },
  searchPath: ['public'],
});

export default new KnexPgAdapter(client);