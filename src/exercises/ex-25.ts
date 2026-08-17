import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);

  const postRepo = ds.getRepository(Post);
  const base = new Date('2024-01-01T00:00:00Z');
  await postRepo.insert([
    { title: 'Charlie', content: 'x', author: user, createdAt: base },
    { title: 'Alpha', content: 'x', author: user, createdAt: base },
    { title: 'Bravo', content: 'x', author: user, createdAt: new Date(base.getTime() + 1000) },
  ]);

  const ordered = await postRepo.find({ order: { createdAt: 'DESC', title: 'ASC' } });

  console.log(
    'Order (createdAt DESC, title ASC):',
    ordered.map((p) => p.title),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
