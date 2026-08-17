import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [u1, u2] = await seedUsers(ds, 2);

  const repo = ds.getRepository(User);

  const loaded = await repo.findOneByOrFail({ id: u1.id });
  loaded.email = 'u1-new@mail.com';
  const savedViaSave = await repo.save(loaded);
  console.log('save() path -> new email:', savedViaSave.email, 'updatedAt bumped:', savedViaSave.updatedAt);

  await repo.update({ id: u2.id }, { email: 'u2-new@mail.com' });
  const afterUpdate = await repo.findOneByOrFail({ id: u2.id });
  console.log('update() path -> new email:', afterUpdate.email);

  console.log(
    'Difference: save() needs a SELECT + full entity in memory and runs hooks; ' +
      'update() is a single UPDATE query, cheaper but skips hooks and returns no entity.',
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
