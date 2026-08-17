import { initDb } from '../data-source';
import { resetAll, seedUsers, seedProfile } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  await seedProfile(ds, user, 'Software engineer', 'https://example.com');

  const userRepo = ds.getRepository(User);
  const withProfile = await userRepo.findOne({ where: { id: user.id }, relations: { profile: true } });

  console.log('User', withProfile?.username, 'profile:', withProfile?.profile);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
