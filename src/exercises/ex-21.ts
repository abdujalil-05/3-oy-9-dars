import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  await seedPosts(ds, user, 4, (i) => ({ published: i % 2 === 0 }));

  const postRepo = ds.getRepository(Post);
  const published = await postRepo.find({ where: { published: true } });

  console.log(
    'Published posts:',
    published.map((p) => p.title),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
