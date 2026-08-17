import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);
  await seedPosts(ds, user, 2);

  const postRepo = ds.getRepository(Post);
  const rows = await postRepo
    .createQueryBuilder('post')
    .leftJoin('post.author', 'user')
    .select(['post.id', 'post.title', 'user.username'])
    .getMany();

  console.log(rows.map((p) => ({ title: p.title, author: p.author?.username })));

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
