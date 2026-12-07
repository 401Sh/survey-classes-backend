import { ApiPropertyOptional } from "@nestjs/swagger"
import { Transform } from "class-transformer"
import { ArrayUnique, IsArray, IsBoolean, IsEnum, IsInt, IsOptional } from "class-validator"
import { DayOfWeek } from "../enums/day-of-week.enum"

export class GetWeeklySlotQueryDto {
    @ApiPropertyOptional({
        description: "Доступны ли дни пользователям",
        example: false,
        type: Boolean,
    })
    @Transform(({ value }) => {
        if (value === "true") return true
        if (value === "false") return false
        return value
    })
    @IsBoolean()
    @IsOptional()
    isActive?: boolean

    @ApiPropertyOptional({
        description: "Список номеров дней недели, в которые проходят занятия. 1 - понедельник, 7 - воскресенье",
        example: [DayOfWeek.FRIDAY, DayOfWeek.SATURDAY],
        type: [Number],
    })
    @Transform(({ value }) => {
        if (Array.isArray(value)) return value.map(Number)
        if (typeof value === "string") return [Number(value)]
        return value
    })
    @IsArray()
    @ArrayUnique()
    @IsEnum(DayOfWeek, { each: true })
    @IsOptional()
    daysOfWeek?: DayOfWeek[]
}