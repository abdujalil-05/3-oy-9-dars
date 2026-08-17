import { initMigratedDb } from '../data-source-migrations';
import { resetAll, seedUsers } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initMigratedDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);

  const postRepo = ds.getRepository(Post);

  const auto = await postRepo.save(
    postRepo.create({ title: 'Hello World! This is TypeORM', content: 'x', author: user }),
  );
  console.log('Auto-generated slug:', auto.slug);

  const manual = await postRepo.save(
    postRepo.create({ title: 'Another post', content: 'x', author: user, slug: 'custom-slug' }),
  );
  console.log('Manually-set slug is preserved:', manual.slug);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
