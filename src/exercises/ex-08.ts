import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  await seedUsers(ds, 5);

  const repo = ds.getRepository(User);
  const all = await repo.find();
  const count = await repo.count();

  console.log('find() returned', all.length, 'users');
  console.log('count():', count);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
