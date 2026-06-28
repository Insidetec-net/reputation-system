import knex from 'knex';

const db = knex({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'adm000',
    database: process.env.DB_NAME || 'reputation_db',
  }
});

async function run() {
  try {
    console.log('--- A verificar o Schema do Banco de Dados ---');

    const hasUsers = await db.schema.hasTable('users');
    if (!hasUsers) {
      await db.schema.createTable('users', (table) => {
        table.uuid('id').primary().defaultTo(db.raw('gen_random_uuid()'));
        table.string('username').notNullable();
        table.decimal('trust_score', 5, 2).defaultTo(1.00);
        table.timestamp('created_at').defaultTo(db.fn.now());
      });
      console.log('✅ Tabela "users" criada.');
    } else {
      console.log('✅ Tabela "users" já existia.');
    }

    const hasEntities = await db.schema.hasTable('entities');
    if (!hasEntities) {
      await db.schema.createTable('entities', (table) => {
        table.uuid('id').primary().defaultTo(db.raw('gen_random_uuid()'));
        table.string('name').notNullable();
        table.decimal('reputation_score', 5, 2).defaultTo(0.00);
        table.integer('rating_count').defaultTo(0);
      });
      console.log('✅ Tabela "entities" criada.');
    } else {
      console.log('✅ Tabela "entities" já existia.');
    }

    const hasRatings = await db.schema.hasTable('ratings');
    if (!hasRatings) {
      await db.schema.createTable('ratings', (table) => {
        table.uuid('id').primary().defaultTo(db.raw('gen_random_uuid()'));
        table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
        table.uuid('entity_id').references('id').inTable('entities').onDelete('CASCADE');
        table.integer('value').notNullable();
        table.string('ip_address').notNullable();
        table.string('device_id').notNullable();
        table.jsonb('location');
        table.boolean('is_flagged').defaultTo(false);
        table.timestamp('created_at').defaultTo(db.fn.now());
      });
      console.log('✅ Tabela "ratings" criada.');
    } else {
      console.log('✅ Tabela "ratings" já existia.');
    }

    console.log('--- Base de dados 100% pronta! ---');
    process.exit(0);
  } catch (err) {
    console.error('ERRO:', err);
    process.exit(1);
  }
}

run();