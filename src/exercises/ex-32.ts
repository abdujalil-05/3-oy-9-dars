import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  await seedPosts(ds, user, 4, (i) => ({ viewCount: [10, 20, 30, 40][i] }));

  const postRepo = ds.getRepository(Post);
  const result = await postRepo
    .createQueryBuilder('post')
    .select('AVG(post.viewCount)', 'avgViews')
    .getRawOne();

  console.log('Average viewCount:', result.avgViews); 

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
