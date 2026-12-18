import { ApiProperty } from "@nestjs/swagger"
import { EnrollmentStatus } from "src/enrollments/enums/enrollment-status.enum"

export class EnrollmentResponseDto {
    @ApiProperty({
        description: "ID записи на занятие",
        example: 1,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "Дата записи на занятие",
        example: "2026-12-18T08:50:00.000Z",
        type: Date,
    })
    enrolledAt: Date

    @ApiProperty({
        description: "Статус записи",
        example: EnrollmentStatus.ACTIVE,
        enum: EnrollmentStatus,
    })
    status: EnrollmentStatus

    @ApiProperty({
        description: "Дата согласия на обработку данных",
        example: "2026-01-02T21:10:42Z",
        type: Date,
    })
    consentedAt: Date

    @ApiProperty({
        description: "Согласие на обработку данных",
        example: true,
        type: Boolean,
    })
    isConsented: boolean
}