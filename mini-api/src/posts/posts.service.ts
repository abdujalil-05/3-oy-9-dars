import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { User } from '../entities/user.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { QueryPostsDto } from './dto/query-posts.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post) private readonly postRepo: Repository<Post>,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) {}

  async create(dto: CreatePostDto): Promise<Post> {
    const author = await this.userRepo.findOneBy({ id: dto.authorId });
    if (!author) {
      throw new NotFoundException('Author not found');
    }
    const post = this.postRepo.create({ title: dto.title, content: dto.content, author });
    return this.postRepo.save(post);
  }

  async findAll(query: QueryPostsDto) {
    const page = Math.max(1, parseInt(query.page ?? '1', 10) || 1);
    const limit = Math.max(1, parseInt(query.limit ?? '10', 10) || 10);

    const where: Record<string, any> = {};
    if (query.published !== undefined) {
      where.published = query.published === 'true';
    }
    if (query.search) {
      where.title = ILike(`%${query.search}%`);
    }

    const [data, total] = await this.postRepo.findAndCount({
      where,
      relations: { author: true },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return { data, total, page, limit };
  }

  async findOne(id: number): Promise<Post> {
    const post = await this.postRepo.findOne({
      where: { id },
      relations: { author: true, categories: true },
    });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async publish(id: number): Promise<Post> {
    const post = await this.findOne(id);
    post.published = true;
    return this.postRepo.save(post);
  }

  async softDelete(id: number): Promise<void> {
    const post = await this.findOne(id);
    await this.postRepo.softRemove(post);
  }
}
