import { ApiProperty } from "@nestjs/swagger"
import { SubscriptionResponseDto } from "./subscription-response.dto"
import { SubscriptionPricingTierDto } from "./enrollment-pricing-tier-response.dto"

export class EnrollmentSubscriptionResponseDto extends SubscriptionResponseDto {
    @ApiProperty({
        description: "Информация о тарифе",
        type: SubscriptionPricingTierDto,
        nullable: true,
    })
    pricingTier?: SubscriptionPricingTierDto | null
}