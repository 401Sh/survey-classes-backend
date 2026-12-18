import { ApiProperty, PickType } from "@nestjs/swagger"
import { EnrollmentChildResponseDto } from "./enrollment-child-response.dto"
import { EnrollmentLessonResponseDto } from "./enrollment-lesson-response.dto"
import { SubscriptionResponseDto } from "./subscription-response.dto"
import { EnrollmentResponseDto } from "./enrollment-response.dto"

class EnrollmentItemDto extends PickType(EnrollmentResponseDto, [
    "id",
    "status",
    "enrolledAt",
] as const) {}

class EnrollmentSubscriptionItemDto extends PickType(SubscriptionResponseDto, [
    "id",
    "isActive",
    "paymentStatus",
    "priceSnapshot",
    "paidAmount",
    "sessionsTotal",
    "sessionsLeft",
] as const) {}

export class EnrollmentDetailedResponseDto extends EnrollmentItemDto {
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
        type: [EnrollmentSubscriptionItemDto],
    })
    subscriptions: EnrollmentSubscriptionItemDto[]
}