import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { Post } from '../entities/Post';

async function decrementViewCount(repo: ReturnType<typeof getRepo>, post: Post) {
  post.viewCount = Math.max(0, post.viewCount - 1);
  return repo.save(post);
}
function getRepo(ds: Awaited<ReturnType<typeof initDb>>) {
  return ds.getRepository(Post);
}

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [author] = await seedUsers(ds, 1);
  const [post] = await seedPosts(ds, author, 1, () => ({ viewCount: 0 }));

  const repo = getRepo(ds);
  console.log('Initial viewCount:', post.viewCount);

  await decrementViewCount(repo, post);
  await decrementViewCount(repo, post);
  const final = await repo.findOneByOrFail({ id: post.id });
  console.log('viewCount after two decrements from 0 (never negative):', final.viewCount);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
