import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('users', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('username').notNullable();
    table.decimal('trust_score', 5, 2).defaultTo(1.00); // 0.00 a 5.00
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });

  await knex.schema.createTable('entities', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('name').notNullable();
    table.decimal('reputation_score', 5, 2).defaultTo(0.00);
    table.integer('rating_count').defaultTo(0);
  });

  await knex.schema.createTable('ratings', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.uuid('entity_id').references('id').inTable('entities').onDelete('CASCADE');
    table.integer('value').notNullable(); // 1 a 5
    
    // Campos de Fraude
    table.string('ip_address').notNullable();
    table.string('device_id').notNullable(); // ID único do aparelho
    table.jsonb('location'); // { "lat": -23.5, "long": -46.6 }
    
    table.boolean('is_flagged').defaultTo(false);
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable('ratings');
  await knex.schema.dropTable('entities');
  await knex.schema.dropTable('users');
}