import { initMigratedDb } from '../data-source-migrations';

async function main() {
  const ds = await initMigratedDb();

  const columns: { name: string }[] = await ds.query('PRAGMA table_info(post)');
  console.log(
    'post columns:',
    columns.map((c) => c.name),
  );
  console.log('slug column present:', columns.some((c) => c.name === 'slug'));

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
