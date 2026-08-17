import { initMigratedDb } from '../data-source-migrations';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initMigratedDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  const posts = await seedPosts(ds, user, 3);

  const postRepo = ds.getRepository(Post);
  await postRepo.softRemove(posts[0]);

  const defaultQuery = await postRepo.find();
  console.log('Default find() excludes soft-deleted:', defaultQuery.length, '(expected 2)');

  const withDeleted = await postRepo.find({ withDeleted: true });
  console.log('find({ withDeleted: true }) includes it:', withDeleted.length, '(expected 3)');

  const deletedRow = withDeleted.find((p) => p.id === posts[0].id);
  console.log('Soft-deleted row has deletedAt set:', deletedRow?.deletedAt instanceof Date);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
