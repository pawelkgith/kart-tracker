import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTrackLengthMeters1796910054428 implements MigrationInterface {
    name = 'AddTrackLengthMeters1796910054428'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tracks" ADD "lengthMeters" integer`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tracks" DROP COLUMN "lengthMeters"`);
    }

}
