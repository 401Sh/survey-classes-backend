import { Body, Controller, Get, Patch, Request } from "@nestjs/common"
import { UsersService } from "../services/users.service"
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiOperation } from "@nestjs/swagger"
import { UpdateUserBodyDto, UserResponseDto } from "../dto"
import { MessageResponseDto } from "src/common/dto/message-response.dto"

@Controller("users/me")
export class UsersController {
    constructor(private usersService: UsersService) {}

    @ApiBearerAuth()
    @ApiOperation({
        summary: "Получение данных профиля",
    })
    @ApiOkResponse({
        description: "Данные профиля пользователя",
        type: UserResponseDto,
    })
    @Get()
    async findById(@Request() req): Promise<UserResponseDto> {
        const userId = req.user.sub

        const result = await this.usersService.findById(userId)

        return result
    }


    @ApiBearerAuth()
    @ApiOperation({
        summary: "Обновление данных профиля",
    })
    @ApiBody({
        description: "Данные для обновления пользователя",
        required: true,
        type: UpdateUserBodyDto,
    })
    @ApiOkResponse({
        description: "Сообщение об удачном обновлении профиля",
        type: MessageResponseDto,
    })
    @Patch()
    async update(
        @Request() req,
        @Body() data: UpdateUserBodyDto,
    ) {
        const userId = req.user.sub

        await this.usersService.updateName(userId, data)

        return {
            message: "User successfully updated",
        }
    }
}