import { ApiProperty } from "@nestjs/swagger"

export class MessageResponseDto {
    @ApiProperty({
        description: "Текстовое сообщение о результате операции",
        example: "Operation completed successfully",
        type: String,
    })
    message: string
}