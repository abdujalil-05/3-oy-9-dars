import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { User } from '../entities/User';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  const [post] = await seedPosts(ds, user, 1);

  console.log('User updatedAt (initial):', user.updatedAt);
  console.log('Post updatedAt (initial):', post.updatedAt);

  await new Promise((r) => setTimeout(r, 1100)); 

  user.username = 'alice_renamed';
  const savedUser = await ds.getRepository(User).save(user);
  post.title = 'Updated title';
  const savedPost = await ds.getRepository(Post).save(post);

  console.log('User updatedAt (after save):', savedUser.updatedAt);
  console.log('Post updatedAt (after save):', savedPost.updatedAt);
  console.log(
    'updatedAt changed:',
    savedUser.updatedAt.getTime() !== user.createdAt.getTime() && savedPost.updatedAt > post.createdAt,
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
