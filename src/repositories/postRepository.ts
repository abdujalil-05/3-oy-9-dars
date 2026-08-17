import { DataSource } from 'typeorm';
import { Post } from '../entities/Post';

export function getPostRepository(ds: DataSource) {
  return ds.getRepository(Post).extend({
    findPublished() {
      return this.find({ where: { published: true }, order: { createdAt: 'DESC' } });
    },
  });
}
