import { ApiProperty } from "@nestjs/swagger"

export class SubscriptionPricingTierDto {
    @ApiProperty({
        description: "ID тарифа",
        example: 14,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "Название тарифа",
        example: "Абонемент 8 занятий",
        type: String,
    })
    label: string

    @ApiProperty({
        description: "Количество занятий в тарифе",
        example: 8,
        type: Number,
    })
    sessionsCount: number
}