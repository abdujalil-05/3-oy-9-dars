import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddSlugToPost1700000001000 implements MigrationInterface {
  name = 'AddSlugToPost1700000001000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      'post',
      new TableColumn({ name: 'slug', type: 'varchar', isNullable: true }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('post', 'slug');
  }
}
