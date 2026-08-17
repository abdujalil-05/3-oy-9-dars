import { initDb } from '../data-source';
import { resetAll } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);

  const repo = ds.getRepository(User);
  const user = repo.create({ username: 'bob', email: 'bob@mail.com' });
  const saved = await repo.save(user);

  console.log('Saved user with generated id:', saved.id, saved.username);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
