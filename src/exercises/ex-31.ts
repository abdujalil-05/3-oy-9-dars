import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  await seedPosts(ds, user, 8, (i) => ({ viewCount: (i + 1) * 10 }));

  const postRepo = ds.getRepository(Post);
  const top5 = await postRepo
    .createQueryBuilder('post')
    .orderBy('post.viewCount', 'DESC')
    .take(5)
    .getMany();

  console.log(
    'Top 5 most viewed:',
    top5.map((p) => `${p.title} (${p.viewCount})`),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
