import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [author] = await seedUsers(ds, 1);

  const postRepo = ds.getRepository(Post);
  const post = await postRepo.save(postRepo.create({ title: 'Relation test', content: 'body', author }));

  console.log('Post saved with authorId FK:', post.id, '-> author', author.id);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
