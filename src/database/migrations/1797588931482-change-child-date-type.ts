import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeChildDateType1797588931482 implements MigrationInterface {
    name = 'ChangeChildDateType1797588931482'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`children\` MODIFY COLUMN \`birthDate\` date NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`children\` MODIFY COLUMN \`birthDate\` datetime NOT NULL`);
    }

}
