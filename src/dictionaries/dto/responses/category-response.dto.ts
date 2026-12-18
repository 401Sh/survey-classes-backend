import { ApiProperty } from "@nestjs/swagger"

export class CategoryResponseDto {
    @ApiProperty({
        description: "ID категории",
        example: 6,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "Название категории",
        example: "Sport",
        type: String,
    })
    name: string
}