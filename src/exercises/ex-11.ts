import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);

  const repo = ds.getRepository(User);
  console.log('Before delete, exists:', !!(await repo.findOneBy({ id: user.id })));

  await repo.delete(user.id);

  const after = await repo.findOneBy({ id: user.id });
  console.log('After delete, exists:', !!after);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
