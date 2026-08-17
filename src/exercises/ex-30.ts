import { initDb } from '../data-source';
import { resetAll, seedUsers, seedPosts } from '../seed';
import { User } from '../entities/User';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [u1, u2, u3] = await seedUsers(ds, 3);
  await seedPosts(ds, u1, 3);
  await seedPosts(ds, u2, 1);

  const userRepo = ds.getRepository(User);

  const usersWithCount = await userRepo
    .createQueryBuilder('user')
    .loadRelationCountAndMap('user.postCountLive', 'user.posts')
    .getMany();
  console.log(
    'Via loadRelationCountAndMap:',
    usersWithCount.map((u) => ({ username: u.username, posts: (u as any).postCountLive })),
  );

  const raw = await userRepo
    .createQueryBuilder('user')
    .leftJoin('user.posts', 'post')
    .select('user.username', 'username')
    .addSelect('COUNT(post.id)', 'postCount')
    .groupBy('user.id')
    .getRawMany();
  console.log('Via groupBy+count:', raw);

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
