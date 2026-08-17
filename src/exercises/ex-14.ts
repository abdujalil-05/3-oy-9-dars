import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { User } from '../entities/User';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  await seedUsers(ds, 1);

  const userRepo = ds.getRepository(User);
  const existingUser = await userRepo.findOneByOrFail({ username: 'user1' });

  const postRepo = ds.getRepository(Post);
  const post = await postRepo.save(
    postRepo.create({ title: 'Linked to existing user', content: 'body', author: existingUser }),
  );

  console.log('New post', post.id, 'linked to existing user', existingUser.id, existingUser.username);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
