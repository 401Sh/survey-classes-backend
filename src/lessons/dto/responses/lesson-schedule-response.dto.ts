import { ApiProperty } from "@nestjs/swagger"
import { ScheduleOverrideResponseDto } from "./schedule-override-response.dto"
import { WeeklySlotResponseDto } from "./weekly-slot-response.dto"

export class LessonScheduleResponseDto {
    @ApiProperty({
        description: "Список дней недели, в которые проходят занятия",
        type: [WeeklySlotResponseDto],
    })
    weeklySlots: WeeklySlotResponseDto[]

    @ApiProperty({
        description: "Список изменений расписания",
        type: [ScheduleOverrideResponseDto],
    })
    overrides: ScheduleOverrideResponseDto[]
}