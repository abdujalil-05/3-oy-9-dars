import { initDb, AppDataSource } from '../data-source';
import { resetAll } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);

  const repo = ds.getRepository(User);
  const user = repo.create({ username: 'alice', email: 'alice@mail.com' });
  const saved = await repo.save(user);

  console.log('Saved user:', saved);
  console.log('createdAt is a Date:', saved.createdAt instanceof Date);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
