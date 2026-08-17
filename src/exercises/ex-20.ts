import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { User } from '../entities/User';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  await ds.query('PRAGMA foreign_keys = ON');

  const [user] = await seedUsers(ds, 1);
  const posts = await seedPosts(ds, user, 3);

  const userRepo = ds.getRepository(User);
  const postRepo = ds.getRepository(Post);

  console.log('Posts before delete:', await postRepo.countBy({ author: { id: user.id } }));

  await userRepo.delete(user.id);

  console.log('Posts after deleting the user (should be 0, FK CASCADE):', await postRepo.count());

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
