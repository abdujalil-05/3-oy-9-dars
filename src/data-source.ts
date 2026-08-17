import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from './entities/User';
import { Post } from './entities/Post';
import { Category } from './entities/Category';
import { Profile } from './entities/Profile';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'blog.db',
  synchronize: true,
  logging: true,
  entities: [User, Post, Category, Profile],
});

export async function initDb(): Promise<DataSource> {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
    console.log('DB ulandi'); 
  }
  return AppDataSource;
}
