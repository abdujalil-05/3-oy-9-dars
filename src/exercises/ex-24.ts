import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { Post } from '../entities/Post';
import { Between, MoreThanOrEqual } from 'typeorm';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);

  const postRepo = ds.getRepository(Post);
  const now = new Date();
  const daysAgo = (n: number) => new Date(now.getTime() - n * 24 * 60 * 60 * 1000);

  await postRepo.insert([
    { title: 'Old post (10 days ago)', content: 'x', author: user, createdAt: daysAgo(10) },
    { title: 'Recent post (3 days ago)', content: 'x', author: user, createdAt: daysAgo(3) },
    { title: 'Fresh post (today)', content: 'x', author: user, createdAt: now },
  ]);

  const sevenDaysAgo = daysAgo(7);

  const withBetween = await postRepo.find({ where: { createdAt: Between(sevenDaysAgo, now) } });
  console.log(
    'Last 7 days via Between:',
    withBetween.map((p) => p.title),
  );

  const withMoreThanOrEqual = await postRepo.find({ where: { createdAt: MoreThanOrEqual(sevenDaysAgo) } });
  console.log(
    'Last 7 days via MoreThanOrEqual:',
    withMoreThanOrEqual.map((p) => p.title),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
