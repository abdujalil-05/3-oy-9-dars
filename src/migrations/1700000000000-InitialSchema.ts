import { MigrationInterface, QueryRunner, Table, TableForeignKey } from 'typeorm';

export class InitialSchema1700000000000 implements MigrationInterface {
  name = 'InitialSchema1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'user',
        columns: [
          { name: 'id', type: 'integer', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
          { name: 'username', type: 'varchar', length: '50', isUnique: true },
          { name: 'email', type: 'varchar', isUnique: true },
          { name: 'createdAt', type: 'datetime', default: "datetime('now')" },
          { name: 'updatedAt', type: 'datetime', default: "datetime('now')" },
        ],
      }),
      true,
    );

    await queryRunner.createTable(
      new Table({
        name: 'category',
        columns: [
          { name: 'id', type: 'integer', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
          { name: 'name', type: 'varchar', isUnique: true },
        ],
      }),
      true,
    );

    await queryRunner.createTable(
      new Table({
        name: 'profile',
        columns: [
          { name: 'id', type: 'integer', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
          { name: 'bio', type: 'varchar', isNullable: true },
          { name: 'website', type: 'varchar', isNullable: true },
          { name: 'userId', type: 'integer', isNullable: true, isUnique: true },
        ],
      }),
      true,
    );

    await queryRunner.createTable(
      new Table({
        name: 'post',
        columns: [
          { name: 'id', type: 'integer', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
          { name: 'title', type: 'varchar' },
          { name: 'content', type: 'text' },
          { name: 'published', type: 'boolean', default: false },
          { name: 'viewCount', type: 'integer', default: 0 },
          { name: 'createdAt', type: 'datetime', default: "datetime('now')" },
          { name: 'updatedAt', type: 'datetime', default: "datetime('now')" },
          { name: 'deletedAt', type: 'datetime', isNullable: true },
          { name: 'authorId', type: 'integer', isNullable: true },
        ],
      }),
      true,
    );

    await queryRunner.createTable(
      new Table({
        name: 'post_categories_category',
        columns: [
          { name: 'postId', type: 'integer', isPrimary: true },
          { name: 'categoryId', type: 'integer', isPrimary: true },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKey(
      'profile',
      new TableForeignKey({
        columnNames: ['userId'],
        referencedTableName: 'user',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      'post',
      new TableForeignKey({
        columnNames: ['authorId'],
        referencedTableName: 'user',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE', 
      }),
    );

    await queryRunner.createForeignKey(
      'post_categories_category',
      new TableForeignKey({
        columnNames: ['postId'],
        referencedTableName: 'post',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'post_categories_category',
      new TableForeignKey({
        columnNames: ['categoryId'],
        referencedTableName: 'category',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('post_categories_category', true);
    await queryRunner.dropTable('post', true);
    await queryRunner.dropTable('profile', true);
    await queryRunner.dropTable('category', true);
    await queryRunner.dropTable('user', true);
  }
}
