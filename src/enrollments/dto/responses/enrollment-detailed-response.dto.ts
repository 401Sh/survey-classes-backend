import { ApiProperty } from "@nestjs/swagger"
import { EnrollmentChildResponseDto } from "./enrollment-child-response.dto"
import { EnrollmentLessonResponseDto } from "./enrollment-lesson-response.dto"
import { SubscriptionResponseDto } from "./subscription-response.dto"
import { EnrollmentResponseDto } from "./enrollment-response.dto"

export class EnrollmentDetailedResponseDto extends EnrollmentResponseDto {
    @ApiProperty({
        description: "Данные о занятии",
        type: EnrollmentLessonResponseDto,
    })
    lesson: EnrollmentLessonResponseDto

    @ApiProperty({
        description: "Данные о ребенке",
        type: EnrollmentChildResponseDto,
        nullable: true,
    })
    child: EnrollmentChildResponseDto

    @ApiProperty({
        description: "Список абонементов записи",
        type: [SubscriptionResponseDto],
    })
    subscriptions: SubscriptionResponseDto[]
}