import { initMigratedDb } from '../data-source-migrations';

async function main() {
  const ds = await initMigratedDb(); 

  const before: { name: string }[] = await ds.query('PRAGMA table_info(user)');
  console.log('user.postCount present before revert:', before.some((c) => c.name === 'postCount'));

  await ds.undoLastMigration();

  const after: { name: string }[] = await ds.query('PRAGMA table_info(user)');
  console.log('user.postCount present after revert:', after.some((c) => c.name === 'postCount'));

  await ds.runMigrations();
  const restored: { name: string }[] = await ds.query('PRAGMA table_info(user)');
  console.log('user.postCount present after re-running migrations:', restored.some((c) => c.name === 'postCount'));

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
