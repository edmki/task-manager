import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddColorToTimeBlockTable1797363019798 implements MigrationInterface {
  name = 'AddColorToTimeBlockTable1797363019798'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "time_blocks" ADD "color" text`)
    await queryRunner.query(
      `ALTER TABLE "time_blocks" ADD CONSTRAINT "ck_time_blocks_color" CHECK ("color" ~ '^#[0-9A-Fa-f]{6}$')`,
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "time_blocks" DROP CONSTRAINT "ck_time_blocks_color"`,
    )
    await queryRunner.query(`ALTER TABLE "time_blocks" DROP COLUMN "color"`)
  }
}
