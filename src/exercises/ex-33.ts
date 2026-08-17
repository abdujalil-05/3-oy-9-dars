import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  await seedPosts(ds, user, 3, (i) => ({ viewCount: i * 10 }));

  const postRepo = ds.getRepository(Post);
  const before = await postRepo.find({ order: { id: 'ASC' } });
  console.log('Before:', before.map((p) => p.viewCount));

  await postRepo
    .createQueryBuilder()
    .update(Post)
    .set({ viewCount: () => 'viewCount + 1' })
    .execute();

  const after = await postRepo.find({ order: { id: 'ASC' } });
  console.log('After bulk +1:', after.map((p) => p.viewCount));

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
