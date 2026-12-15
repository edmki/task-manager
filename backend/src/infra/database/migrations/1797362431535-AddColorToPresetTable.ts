import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddColorToPresetTable1797362431535 implements MigrationInterface {
  name = 'AddColorToPresetTable1797362431535'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "time_block_presets" ADD "color" text`)
    await queryRunner.query(
      `ALTER TABLE "time_block_presets" ADD CONSTRAINT "ck_time_block_presets_color" CHECK ("color" ~ '^#[0-9A-Fa-f]{6}$')`,
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "time_block_presets" DROP CONSTRAINT "ck_time_block_presets_color"`,
    )
    await queryRunner.query(
      `ALTER TABLE "time_block_presets" DROP COLUMN "color"`,
    )
  }
}
