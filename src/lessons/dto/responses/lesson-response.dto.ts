import { ApiProperty } from "@nestjs/swagger"
import { CategoryResponseDto } from "src/dictionaries/dto/responses/category-response.dto"
import { ImageResponseDto } from "./image-response.dto"

export class LessonResponseDto {
    @ApiProperty({
        required: true,
        description: "ID занятия",
        example: 1,
    })
    id: number

    @ApiProperty({
        description: "Название занятия",
        example: "New test lesson",
        type: String,
    })
    name: string

    @ApiProperty({
        description: "Описание занятия",
        example: "Some test text for lesson",
        type: String,
        nullable: true,
    })
    description?: string | null

    @ApiProperty({
        description: "Минимальный возраст ребенка",
        example: 45,
        type: Number,
    })
    minAge: number

    @ApiProperty({
        description: "Преподаватель проводящий занятия",
        example: "John Smith",
        type: String,
        nullable: true,
    })
    teacher?: string | null

    @ApiProperty({
        description: "Дата начала курса занятия",
        example: "2026-01-27T21:10:42Z",
        type: Date,
        nullable: true,
    })
    startsAt?: Date | null

    @ApiProperty({
        description: "Дата окончания курса занятия",
        example: "2026-02-14T21:10:42Z",
        type: Date,
        nullable: true,
    })
    endsAt?: Date | null

    @ApiProperty({
        description: "Список категорий, связанных с занятием",
        type: [CategoryResponseDto],
    })
    categories: CategoryResponseDto[]

    @ApiProperty({
        description: "Список изображений, связанных с занятием",
        type: [ImageResponseDto],
    })
    images: ImageResponseDto[]
}