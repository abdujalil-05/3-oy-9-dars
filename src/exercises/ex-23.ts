import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { Post } from '../entities/Post';
import { MoreThan } from 'typeorm';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  await seedPosts(ds, user, 4, (i) => ({ viewCount: i * 60 })); 

  const postRepo = ds.getRepository(Post);
  const popular = await postRepo.find({ where: { viewCount: MoreThan(100) } });

  console.log(
    'Posts with viewCount > 100:',
    popular.map((p) => `${p.title} (${p.viewCount})`),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
