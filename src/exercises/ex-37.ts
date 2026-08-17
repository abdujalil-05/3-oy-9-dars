import { initMigratedDb } from '../data-source-migrations';
import { resetAll, seedUsers } from '../seed';
import { User } from '../entities/User';
import { Post } from '../entities/Post';

async function main() {
  const ds = await initMigratedDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);

  await ds.transaction(async (manager) => {
    const post = manager.create(Post, { title: 'Tx post', content: 'body', author: user });
    await manager.save(post);
    await manager.increment(User, { id: user.id }, 'postCount', 1);
  });

  const afterSuccess = await ds.getRepository(User).findOneByOrFail({ id: user.id });
  const postsAfterSuccess = await ds.getRepository(Post).countBy({ author: { id: user.id } });
  console.log('After successful tx -> postCount:', afterSuccess.postCount, 'actual posts:', postsAfterSuccess);

  const postsBefore = await ds.getRepository(Post).count();
  try {
    await ds.transaction(async (manager) => {
      const post = manager.create(Post, { title: 'Should be rolled back', content: 'body', author: user });
      await manager.save(post);
      throw new Error('Simulated failure before increment');
    });
  } catch (err: any) {
    console.log('Transaction failed as expected:', err.message);
  }
  const postsAfter = await ds.getRepository(Post).count();
  console.log('Post count unchanged after rollback:', postsBefore, '->', postsAfter, '(equal means rollback worked)');

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
