import { ApiProperty } from "@nestjs/swagger"

export class EnrollmentLessonResponseDto {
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
}