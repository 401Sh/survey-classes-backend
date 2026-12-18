import { ApiProperty } from "@nestjs/swagger"

export class PaginationMetaDto {
    @ApiProperty({
        description: "Общее количество записей",
        example: 6,
        type: Number,
    })
    totalCount: number

    @ApiProperty({
        description: "Общее количество страниц",
        example: 2,
        type: Number,
    })
    totalPagesAmount: number

    @ApiProperty({
        description: "Текущая страница",
        example: 1,
        type: Number,
    })
    currentPage: number
}