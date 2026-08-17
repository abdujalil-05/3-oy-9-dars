import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [author] = await seedUsers(ds, 1);

  const repo = ds.getRepository(Post);
  const post = repo.create({
    title: 'My first post',
    content: 'This is a long text stored in a TEXT column.',
    author,
  });
  const saved = await repo.save(post);

  console.log('Saved post:', saved);
  console.log('published defaults to false:', saved.published === false);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
