import { initDb } from '../data-source';
import { resetAll, seedUsers } from '../seed';
import { Post } from '../entities/Post';
import { ILike } from 'typeorm';

async function main() {
  const ds = await initDb();
  await resetAll(ds);
  const [user] = await seedUsers(ds, 1);

  const postRepo = ds.getRepository(Post);
  await postRepo.save([
    postRepo.create({ title: 'Learning TypeORM basics', content: 'x', author: user }),
    postRepo.create({ title: 'Advanced NestJS patterns', content: 'x', author: user }),
    postRepo.create({ title: 'TYPEORM migrations deep dive', content: 'x', author: user }),
  ]);

  const matches = await postRepo.find({ where: { title: ILike('%typeorm%') } });

  console.log(
    'Titles containing "typeorm" (case-insensitive):',
    matches.map((p) => p.title),
  );

  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
