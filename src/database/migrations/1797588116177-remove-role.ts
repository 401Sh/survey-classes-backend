import { MigrationInterface, QueryRunner } from "typeorm";

export class RemoveRole1797588116177 implements MigrationInterface {
    name = 'RemoveRole1797588116177'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`UPDATE \`users\` SET \`role\` = 'user' WHERE \`role\` = 'moderator'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`role\` \`role\` enum ('admin', 'user') NOT NULL DEFAULT 'user'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`role\` \`role\` enum ('admin', 'moderator', 'user') NOT NULL DEFAULT 'user'`);
    }

}
