import { ApiProperty } from "@nestjs/swagger"
import { DayOfWeek } from "src/lessons/enums/day-of-week.enum"

export class WeeklySlotResponseDto {
    @ApiProperty({
        description: "ID дня",
        example: 1,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "Номер дня недели, в который проходит занятие. 1 - понедельник, 7 - воскресенье",
        example: DayOfWeek.THURSDAY,
        enum: DayOfWeek,
    })
    dayOfWeek: DayOfWeek

    @ApiProperty({
        description: "Время начала занятия",
        example: "12:30",
        type: String,
    })
    startTime: string

    @ApiProperty({
        description: "Длительность занятия в минутах",
        example: 45,
        type: Number,
    })
    durationMinutes: number

    @ApiProperty({
        description: "Адрес проведения занятия",
        example: "London, 221B Baker Street",
        type: String,
    })
    address: string
}