import { ChildrenService } from "../services/children.service"
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Request } from "@nestjs/common"
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiOperation, ApiParam } from "@nestjs/swagger"
import { ChildResponseDto, CreateChildBodyDto, UpdateChildBodyDto } from "../dto"
import { MessageResponseDto } from "src/common/dto/message-response.dto"

@Controller("users/me/children")
export class ChildrenController {
    constructor(private childrenService: ChildrenService) {}

    @ApiBearerAuth()
    @ApiOperation({
        summary: "Создание ребенка пользователя",
    })
    @ApiBody({
        description: "Данные для создания ребенка",
        required: true,
        type: CreateChildBodyDto,
    })
    @ApiOkResponse({
        description: "Данные ребенка пользователя",
        type: ChildResponseDto,
    })
    @Post()
    async create(
        @Request() req,
        @Body() data: CreateChildBodyDto,
    ): Promise<ChildResponseDto> {
        const userId = req.user.sub

        const result = await this.childrenService.create(userId, data)

        return result
    }


    @ApiBearerAuth()
    @ApiOperation({
        summary: "Получение всех детей пользователя",
    })
    @ApiOkResponse({
        description: "Список детей пользователя",
        type: [ChildResponseDto],
    })
    @Get()
    async findAll(@Request() req): Promise<ChildResponseDto[]> {
        const userId = req.user.sub

        const result = await this.childrenService.findAll(userId)

        return result
    }


    @ApiBearerAuth()
    @ApiOperation({
        summary: "Получение данных ребенка пользователя",
    })
    @ApiParam({
        name: "childId",
        required: true,
        description: "ID ребенка",
        example: 1,
    })
    @ApiOkResponse({
        description: "Данные ребенка пользователя",
        type: ChildResponseDto,
    })
    @Get(":childId")
    async findById(
        @Request() req,
        @Param("childId", ParseIntPipe) childId: number,
    ): Promise<ChildResponseDto> {
        const userId = req.user.sub

        const result = await this.childrenService.findById(userId, childId)

        return result
    }


    @ApiBearerAuth()
    @ApiOperation({
        summary: "Обновление данных ребенка пользователя",
    })
    @ApiParam({
        name: "childId",
        required: true,
        description: "ID ребенка",
        example: 1,
    })
    @ApiBody({
        description: "Данные для обновления ребенка",
        required: true,
        type: UpdateChildBodyDto,
    })
    @ApiOkResponse({
        description: "Сообщение об удачном обновлении ребенка",
        type: MessageResponseDto,
    })
    @Patch(":childId")
    async update(
        @Request() req,
        @Param("childId", ParseIntPipe) childId: number,
        @Body() data: UpdateChildBodyDto,
    ): Promise<MessageResponseDto> {
        const userId = req.user.sub

        await this.childrenService.update(userId, childId, data)

        return {
            message: "Child successfully updated",
        }
    }


    @ApiBearerAuth()
    @ApiOperation({
        summary: "Удаление ребенка пользователя",
    })
    @ApiParam({
        name: "childId",
        required: true,
        description: "ID ребенка",
        example: 1,
    })
    @ApiOkResponse({
        description: "Сообщение об удачном удалении ребенка",
        type: MessageResponseDto,
    })
    @Delete(":childId")
    async remove(
        @Request() req,
        @Param("childId", ParseIntPipe) childId: number,
    ): Promise<MessageResponseDto> {
        const userId = req.user.sub

        await this.childrenService.delete(userId, childId)

        return {
            message: "Child deleted successfully",
        }
    }
}