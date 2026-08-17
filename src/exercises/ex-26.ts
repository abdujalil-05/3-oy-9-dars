import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  await seedPosts(ds, user, 12);

  const postRepo = ds.getRepository(Post);
  const page = 2;
  const limit = 5;

  const [items, total] = await postRepo.findAndCount({
    order: { id: 'ASC' },
    skip: (page - 1) * limit,
    take: limit,
  });

  console.log(`Page ${page} (limit ${limit}) of ${total} total posts:`);
  console.log(items.map((p) => p.title));

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
