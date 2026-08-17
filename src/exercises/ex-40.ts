import { initMigratedDb } from '../data-source-migrations';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { getPostRepository } from '../repositories/postRepository';

async function main() {
  const ds = await initMigratedDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  await seedPosts(ds, user, 4, (i) => ({ published: i % 2 === 0 }));

  const postRepo = getPostRepository(ds);
  const published = await postRepo.findPublished();

  console.log(
    'findPublished():',
    published.map((p) => p.title),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
