import { ApiProperty, PickType } from "@nestjs/swagger"
import { EnrollmentResponseDto } from "./enrollment-response.dto"
import { SubscriptionResponseDto } from "./subscription-response.dto"
import { PaginatedResult } from "src/common/interfaces/paginated-result.interface"
import { PaginationMetaDto } from "src/common/dto/pagination-meta.dto"
import { EnrollmentChildResponseDto } from "./enrollment-child-response.dto"
import { EnrollmentLessonResponseDto } from "./enrollment-lesson-response.dto"

class EnrollmentListSubscriptionDto extends PickType(SubscriptionResponseDto, [
    "id",
    "isActive",
    "paymentStatus",
    "sessionsTotal",
    "sessionsLeft",
] as const) {}

class EnrollmentListItemResponseDto extends PickType(EnrollmentResponseDto, [
    "id",
    "enrolledAt",
    "status",
] as const) {
    @ApiProperty({
        description: "Данные о ребенке",
        type: EnrollmentChildResponseDto,
        nullable: true,
    })
    child: EnrollmentChildResponseDto

    @ApiProperty({
        description: "Данные о занятии",
        type: EnrollmentLessonResponseDto,
    })
    lesson: EnrollmentLessonResponseDto

    @ApiProperty({
        description: "Активные абонементы",
        type: [EnrollmentListSubscriptionDto],
    })
    subscriptions: EnrollmentListSubscriptionDto[]
}

export class EnrollmentListResponseDto implements PaginatedResult<EnrollmentListItemResponseDto> {
    @ApiProperty({
        description: "Список записей на занятия",
        type: [EnrollmentListItemResponseDto],
    })
    data: EnrollmentListItemResponseDto[]

    @ApiProperty({
        description: "Метаданные пагинации",
        type: PaginationMetaDto,
    })
    meta: PaginationMetaDto
}