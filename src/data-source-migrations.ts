import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from './entities/User';
import { Post } from './entities/Post';
import { Category } from './entities/Category';
import { Profile } from './entities/Profile';
import { InitialSchema1700000000000 } from './migrations/1700000000000-InitialSchema';
import { AddSlugToPost1700000001000 } from './migrations/1700000001000-AddSlugToPost';
import { AddPostCountToUser1700000002000 } from './migrations/1700000002000-AddPostCountToUser';

export const MigrationDataSource = new DataSource({
  type: 'sqlite',
  database: 'blog_migrations.db',
  synchronize: false,
  logging: true,
  entities: [User, Post, Category, Profile],
  migrations: [
    InitialSchema1700000000000,
    AddSlugToPost1700000001000,
    AddPostCountToUser1700000002000,
  ],
});

export async function initMigratedDb(): Promise<DataSource> {
  if (!MigrationDataSource.isInitialized) {
    await MigrationDataSource.initialize();
    console.log('DB ulandi (migrations)');
  }
  const pending = await MigrationDataSource.showMigrations();
  if (pending) {
    await MigrationDataSource.runMigrations();
  }
  return MigrationDataSource;
}
