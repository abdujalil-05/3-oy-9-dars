import { initMigratedDb, MigrationDataSource } from '../data-source-migrations';

async function main() {
  const ds = await initMigratedDb(); 

  const tables: { name: string }[] = await ds.query(
    "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name != 'migrations'",
  );
  console.log(
    'Tables created by migrations:',
    tables.map((t) => t.name),
  );

  const executed = await MigrationDataSource.query('SELECT * FROM migrations ORDER BY id');
  console.log('Migrations table:', executed);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
