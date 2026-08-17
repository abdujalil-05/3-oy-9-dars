import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddPostCountToUser1700000002000 implements MigrationInterface {
  name = 'AddPostCountToUser1700000002000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      'user',
      new TableColumn({ name: 'postCount', type: 'integer', default: 0 }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('user', 'postCount');
  }
}
