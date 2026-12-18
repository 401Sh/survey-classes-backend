import { ApiProperty } from "@nestjs/swagger"

export class ChildResponseDto {
    @ApiProperty({
        description: "ID ребенка",
        example: 1,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "Имя ребенка",
        example: "Adam",
        type: String,
    })
    firstName: string

    @ApiProperty({
        description: "Фамилия ребенка",
        example: "Smith",
        type: String,
    })
    secondName: string

    @ApiProperty({
        description: "Дата рождения",
        example: "2024-05-27",
        type: Date,
        format: "date",
    })
    birthDate: Date
}