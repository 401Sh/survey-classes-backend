import {
    ArrayUnique,
    IsArray,
    IsBoolean,
    IsDate,
    IsEnum,
    IsInt,
    IsOptional,
    IsString,
    MaxLength,
} from "class-validator"
import { Transform, Type } from "class-transformer"
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { LABEL_MAX_LENGTH, TEXT_MAX_LENGTH } from "src/common/constants/dto-request-limits.constant"
import { EnrollmentMode } from "../enums/enrollment-mode.enum"

export class CreateLessonBodyDto {
    @ApiProperty({
        description: "Название занятия",
        example: "New test lesson",
        type: String,
    })
    @IsString()
    @MaxLength(LABEL_MAX_LENGTH, {
        message: `Name must be at most ${LABEL_MAX_LENGTH} characters`
    })
    name: string

    @ApiPropertyOptional({
        description: "Доступно ли занятие для пользователей",
        example: true,
        type: Boolean,
        default: false,
    })
    @Transform(({ value }) => {
        if (value === "true") return true
        if (value === "false") return false
        return value
    })
    @IsBoolean()
    @IsOptional()
    isActive: boolean = false

    @ApiPropertyOptional({
        description: "Минимальный возраст ребенка",
        example: 45,
        type: Number,
        default: 0,
    })
    @Type(() => Number)
    @IsInt()
    minAge: number = 0

    @ApiPropertyOptional({
        description: "Описание занятия",
        example: "Some test text for lesson",
        type: String,
    })
    @IsString()
    @IsOptional()
    @MaxLength(TEXT_MAX_LENGTH, {
        message: `Description must be at most ${TEXT_MAX_LENGTH} characters`
    })
    description?: string

    @ApiPropertyOptional({
        description: "Преподаватель проводящий занятия",
        example: "John Smith",
        type: String,
    })
    @IsString()
    @IsOptional()
    @MaxLength(TEXT_MAX_LENGTH, {
        message: `Teacher string must be at most ${TEXT_MAX_LENGTH} characters`
    })
    teacher?: string

    @ApiPropertyOptional({
        description: "Дата начала курса занятия",
        example: "2026-01-27T21:10:42Z",
        type: Date,
    })
    @Type(() => Date)
    @IsDate()
    @IsOptional()
    startsAt?: Date
    
    @ApiPropertyOptional({
        description: "Дата окончания курса занятия",
        example: "2026-02-14T21:10:42Z",
        type: Date,
    })
    @Type(() => Date)
    @IsDate()
    @IsOptional()
    endsAt?: Date

    @ApiPropertyOptional({
        description: `Принцип одобрения записей на занятие. Принятия всех заявок - AUTO, ручное одобрение - MANUAL.
            Автоматическое принятие заявок работает только для занятий, не требующих заполнения опроса для записи`,
        example: EnrollmentMode.AUTO,
        enum: EnrollmentMode,
    })
    @IsEnum(EnrollmentMode)
    @IsOptional()
    enrollmentMode: EnrollmentMode = EnrollmentMode.MANUAL

    @ApiPropertyOptional({
        description: "Список id категорий, связанных с занятием",
        example: [1, 13, 5],
        isArray: true,
        type: () => Number,
    })
    @IsArray()
    @ArrayUnique()
    @Type(() => Number)
    @IsInt({ each: true })
    @IsOptional()
    categoryIds: number[] = []
}