import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  await seedPosts(ds, user, 3);

  const userRepo = ds.getRepository(User);
  const withPosts = await userRepo.findOne({ where: { id: user.id }, relations: { posts: true } });

  console.log('User', withPosts?.username, 'has', withPosts?.posts.length, 'posts:');
  console.log(withPosts?.posts.map((p) => p.title));

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
