import { ApiProperty } from "@nestjs/swagger"

export class AttendanceResponseDto {
    @ApiProperty({
        description: "ID посещения",
        example: 1,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "Дата посещения",
        example: "2026-12-21T09:00:00.000Z",
        type: Date,
        format: "date",
    })
    date: Date

    @ApiProperty({
        description: "Присутствовал ли ребенок",
        example: true,
        type: Boolean,
    })
    isPresent: boolean

    @ApiProperty({
        description: "Комментарий преподавателя",
        example: "Good work",
        type: String,
        nullable: true,
    })
    note?: string | null
}