import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);

  const repo = ds.getRepository(User);

  const found = await repo.findOneBy({ id: user.id });
  console.log('findOneBy found:', found?.username);

  const notFoundId = user.id + 999;
  const missing = await repo.findOneBy({ id: notFoundId });
  console.log('findOneBy on missing id returns:', missing); 

  try {
    await repo.findOneByOrFail({ id: notFoundId });
  } catch (err: any) {
    console.log('findOneByOrFail threw as expected:', err.name, '-', err.message.split('\n')[0]);
  }

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
