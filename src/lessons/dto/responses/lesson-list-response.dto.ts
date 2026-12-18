import { ApiProperty, OmitType } from "@nestjs/swagger"
import { PaginatedResult } from "src/common/interfaces/paginated-result.interface"
import { LessonResponseDto } from "./lesson-response.dto"
import { PricingTierResponseDto } from "./pricing-tier-response.dto"
import { WeeklySlotResponseDto } from "./weekly-slot-response.dto"
import { PaginationMetaDto } from "src/common/dto/pagination-meta.dto"

export class LessonListItemResponseDto extends OmitType(LessonResponseDto, ["images"] as const) {
    @ApiProperty({
        description: "Список доступных тарифов",
        type: [PricingTierResponseDto],
    })
    pricingTiers: PricingTierResponseDto[]

    @ApiProperty({
        description: "Список дней недели, в которые проходят занятия",
        type: [WeeklySlotResponseDto],
    })
    weeklySlots: WeeklySlotResponseDto[]
}

export class LessonListResponseDto implements PaginatedResult<LessonListItemResponseDto> {
    @ApiProperty({
        description: "Список занятий",
        type: [LessonListItemResponseDto],
    })
    data: LessonListItemResponseDto[]

    @ApiProperty({
        description: "Метаданные пагинации",
        type: PaginationMetaDto,
    })
    meta: PaginationMetaDto
}