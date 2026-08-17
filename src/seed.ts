import { DataSource } from 'typeorm';
import { User } from './entities/User';
import { Post } from './entities/Post';
import { Category } from './entities/Category';
import { Profile } from './entities/Profile';

export async function resetAll(ds: DataSource): Promise<void> {
  await ds.query('DELETE FROM post_categories_category');
  await ds.query('DELETE FROM post');
  await ds.query('DELETE FROM profile');
  await ds.query('DELETE FROM category');
  await ds.query('DELETE FROM user');
}

export async function seedUsers(ds: DataSource, count: number): Promise<User[]> {
  const repo = ds.getRepository(User);
  const users = Array.from({ length: count }, (_, i) =>
    repo.create({ username: `user${i + 1}`, email: `user${i + 1}@mail.com` }),
  );
  return repo.save(users);
}

export async function seedPosts(
  ds: DataSource,
  author: User,
  count: number,
  overrides?: (i: number) => Partial<Post>,
): Promise<Post[]> {
  const repo = ds.getRepository(Post);
  const posts = Array.from({ length: count }, (_, i) =>
    repo.create({
      title: `Post ${i + 1} by ${author.username}`,
      content: `Content of post ${i + 1}`,
      author,
      ...(overrides ? overrides(i) : {}),
    }),
  );
  return repo.save(posts);
}

export async function seedCategories(ds: DataSource, names: string[]): Promise<Category[]> {
  const repo = ds.getRepository(Category);
  const categories = names.map((name) => repo.create({ name }));
  return repo.save(categories);
}

export async function seedProfile(ds: DataSource, user: User, bio: string, website: string): Promise<Profile> {
  const repo = ds.getRepository(Profile);
  const profile = repo.create({ user, bio, website });
  return repo.save(profile);
}
