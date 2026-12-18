import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeAttendanceDateType1797607984650 implements MigrationInterface {
    name = 'ChangeAttendanceDateType1797607984650'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`attendances\` MODIFY COLUMN \`date\` date NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`attendances\` MODIFY COLUMN \`date\` datetime NOT NULL`);
    }

}
