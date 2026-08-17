import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts, seedCategories } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  const [post] = await seedPosts(ds, user, 1);
  const [tech, life] = await seedCategories(ds, ['Tech', 'Life']);

  const postRepo = ds.getRepository(Post);
  post.categories = [tech, life];
  await postRepo.save(post);

  let reloaded = await postRepo.findOneOrFail({ where: { id: post.id }, relations: { categories: true } });
  console.log(
    'Before removal:',
    reloaded.categories.map((c) => c.name),
  );

  reloaded.categories = reloaded.categories.filter((c) => c.name !== 'Life');
  await postRepo.save(reloaded);

  reloaded = await postRepo.findOneOrFail({ where: { id: post.id }, relations: { categories: true } });
  console.log(
    'After removal:',
    reloaded.categories.map((c) => c.name),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
