import { ApiProperty } from "@nestjs/swagger"

export class PricingTierResponseDto {
    @ApiProperty({
        description: "ID тарифа",
        example: 1,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "Название тарифа (абонемент, 1 занятие и тд)",
        example: "10 days",
        type: String,
    })
    label: string

    @ApiProperty({
        description: "Цена (до двух знаков после запятой)",
        example: 120.32,
        type: Number,
    })
    price: number

    @ApiProperty({
        description: "Количество занятий для посещения",
        example: 8,
        type: Number,
    })
    sessionsCount: number
}