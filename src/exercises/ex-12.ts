import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  await seedUsers(ds, 3);

  const repo = ds.getRepository(User);
  const partial = await repo.find({ select: { username: true, email: true } });

  console.log('Partial rows (only username/email should be set, id excluded from select):');
  console.log(partial);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
