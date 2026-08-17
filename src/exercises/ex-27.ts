import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { Post } from '../entities/Post';
import { MoreThan } from 'typeorm';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);

  const postRepo = ds.getRepository(Post);
  await postRepo.save([
    postRepo.create({ title: 'Published, low views', content: 'x', author: user, published: true, viewCount: 5 }),
    postRepo.create({ title: 'Unpublished, high views', content: 'x', author: user, published: false, viewCount: 500 }),
    postRepo.create({ title: 'Unpublished, low views', content: 'x', author: user, published: false, viewCount: 2 }),
  ]);

  const result = await postRepo.find({
    where: [{ published: true }, { viewCount: MoreThan(100) }],
  });

  console.log(
    'Published OR viewCount > 100:',
    result.map((p) => p.title),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
