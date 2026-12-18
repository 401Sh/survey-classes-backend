import { ApiProperty } from "@nestjs/swagger"
import { PaymentStatus } from "src/enrollments/enums/payment-status.enum"

export class SubscriptionResponseDto {
    @ApiProperty({
        description: "ID абонемента",
        example: 10,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "Активен ли абонемент",
        example: true,
        type: Boolean,
    })
    isActive: boolean

    @ApiProperty({
        description: "Статус оплаты",
        example: PaymentStatus.UNPAID,
        enum: PaymentStatus,
    })
    paymentStatus: PaymentStatus

    @ApiProperty({
        description: "Стоимость абонемента на момент покупки",
        example: 5000,
        type: Number,
    })
    priceSnapshot: number

    @ApiProperty({
        description: "Оплаченная сумма",
        example: 0,
        type: Number,
    })
    paidAmount: number

    @ApiProperty({
        description: "Дата и время оплаты",
        example: "2026-12-18T09:00:00.000Z",
        type: Date,
        nullable: true,
    })
    paidAt?: Date | null

    @ApiProperty({
        description: "Всего занятий в абонементе",
        example: 1,
        type: Number,
    })
    sessionsTotal: number

    @ApiProperty({
        description: "Осталось занятий",
        example: 1,
        type: Number,
    })
    sessionsLeft: number

    @ApiProperty({
        description: "Сумма возврата",
        example: 5000,
        type: Number,
        nullable: true,
    })
    refundedAmount?: number | null

    @ApiProperty({
        description: "Дата и время возврата",
        example: "2026-12-18T09:00:00.000Z",
        type: Date,
        nullable: true,
    })
    refundedAt?: Date | null
}