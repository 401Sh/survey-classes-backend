import { ApiProperty } from "@nestjs/swagger"
import { ScheduleOverrideStatus } from "src/lessons/enums/schedule-override-status.enum"

export class ScheduleOverrideResponseDto {
    @ApiProperty({
        description: "ID изменения",
        example: 1,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "Дата измененного занятия",
        example: "2026-03-15",
        type: Date,
        format: "date"
    })
    date: Date

    @ApiProperty({
        description: "Время начала занятия",
        example: "12:30",
        type: String,
        nullable: true,
    })
    startTime?: string | null

    @ApiProperty({
        description: "Адрес проведения занятия",
        example: "London, 221B Baker Street",
        type: String,
        nullable: true,
    })
    address?: string | null

    @ApiProperty({
        description: "Статус занятия",
        example: ScheduleOverrideStatus.CANCELLED,
        enum: ScheduleOverrideStatus,
    })
    status: ScheduleOverrideStatus

    @ApiProperty({
        description: "Информация об изменении занятия",
        example: "holiday weekends",
        type: String,
        nullable: true,
    })
    note?: string | null
}