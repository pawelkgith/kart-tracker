import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1796725446408 implements MigrationInterface {
    name = 'InitSchema1796725446408'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "sessions" ("id" SERIAL NOT NULL, "title" character varying(150) NOT NULL, "notes" text, "bestLapMs" integer NOT NULL, "sessionDate" TIMESTAMP NOT NULL, "driverId" integer NOT NULL, "trackId" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_3238ef96f18b355b671619111bc" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "drivers" ("id" SERIAL NOT NULL, "nickname" character varying(100) NOT NULL, "email" character varying(150) NOT NULL, "phoneEncrypted" text, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_d4cfc1aafe3a14622aee390edb2" UNIQUE ("email"), CONSTRAINT "PK_92ab3fb69e566d3eb0cae896047" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "tracks" ("id" SERIAL NOT NULL, "name" character varying(150) NOT NULL, "city" character varying(100) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_242a37ffc7870380f0e611986e8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "sessions" ADD CONSTRAINT "FK_7c1f7a3be4c5d4536d9e4ce3c60" FOREIGN KEY ("driverId") REFERENCES "drivers"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "sessions" ADD CONSTRAINT "FK_8c602a1c88bba5b7bf6edc1727d" FOREIGN KEY ("trackId") REFERENCES "tracks"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "sessions" DROP CONSTRAINT "FK_8c602a1c88bba5b7bf6edc1727d"`);
        await queryRunner.query(`ALTER TABLE "sessions" DROP CONSTRAINT "FK_7c1f7a3be4c5d4536d9e4ce3c60"`);
        await queryRunner.query(`DROP TABLE "tracks"`);
        await queryRunner.query(`DROP TABLE "drivers"`);
        await queryRunner.query(`DROP TABLE "sessions"`);
    }

}
