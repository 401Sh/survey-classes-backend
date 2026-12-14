import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { IsString } from "class-validator"

export class JWTTokensReturnDto {
    @ApiProperty({
        description: "Access токен доступа",
        type: String,
    })
    @IsString()
    accessToken: string

    @ApiPropertyOptional({
        description: "Refresh токен для обновления токена доступа (только для мобильного приложения)",
        type: String,
    })
    @IsString()
    refreshToken?: string
}