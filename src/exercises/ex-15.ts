import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [u1, u2] = await seedUsers(ds, 2);
  await seedPosts(ds, u1, 2);
  await seedPosts(ds, u2, 1);

  const postRepo = ds.getRepository(Post);
  const posts = await postRepo.find({ relations: { author: true } });

  console.log(
    posts.map((p) => ({ title: p.title, author: p.author.username })),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
