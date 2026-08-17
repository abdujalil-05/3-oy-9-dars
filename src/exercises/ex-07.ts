import { initDb } from '../data-source';
import { resetAll } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);

  const repo = ds.getRepository(User);
  const users = [1, 2, 3, 4, 5].map((i) => repo.create({ username: `user${i}`, email: `user${i}@mail.com` }));
  const saved = await repo.save(users);

  console.log(
    'Saved',
    saved.length,
    'users:',
    saved.map((u) => u.username),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
