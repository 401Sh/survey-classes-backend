import { ApiProperty } from "@nestjs/swagger"
import { UserRole } from "src/users/enums/user-role.enum"

export class UserResponseDto {
    @ApiProperty({
        description: "ID пользователя",
        example: 1,
        type: Number,
    })
    id: number

    @ApiProperty({
        description: "Почта пользователя",
        example: "user123@mail.example",
        type: String,
    })
    email: string

    @ApiProperty({
        description: "Имя пользователя",
        example: "Adam",
        type: String,
    })
    firstName: string

    @ApiProperty({
        description: "Фамилия пользователя",
        example: "Smith",
        type: String,
    })
    secondName: string

    @ApiProperty({
        description: "Роль пользователя",
        example: UserRole.USER,
        enum: UserRole,
    })
    role: UserRole
}