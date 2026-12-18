import { ApiProperty } from "@nestjs/swagger"

export class ImageResponseDto {
    @ApiProperty({
        description: "ID изображения",
        example: 6,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "URL изображения",
        example: "http://example.com/img/1",
        type: String,
    })
    path: string

    @ApiProperty({
        description: "Позиция изображения",
        example: 0,
        type: Number,
    })
    position: number
}