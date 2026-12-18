import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query, Request } from "@nestjs/common"
import { EnrollmentsService } from "../services/enrollments.service"
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiOperation, ApiParam } from "@nestjs/swagger"
import {
    CreateEnrollmentBodyDto,
    CreateEnrollmentSubscriptionBodyDto,
    EnrollmentDetailedResponseDto,
    EnrollmentListResponseDto,
    EnrollmentResponseDto,
    EnrollmentSubscriptionResponseDto,
    GetEnrollmentListQueryDto,
    SubscriptionResponseDto,
} from "../dto"
import { MessageResponseDto } from "src/common/dto/message-response.dto"

@Controller("enrollments/me")
export class EnrollmentsController {
    constructor(private enrollmentsService: EnrollmentsService) {}

    @ApiBearerAuth()
    @ApiOperation({
        summary: "Создание записи на занятие",
    })
    @ApiBody({
        description: "Данные для создания записи на занятие",
        required: true,
        type: CreateEnrollmentBodyDto,
    })
    @ApiOkResponse({
        description: "Данные записи на занятие",
        type: EnrollmentResponseDto,
    })
    @Post()
    async create(
        @Request() req,
        @Body() data: CreateEnrollmentBodyDto,
    ): Promise<EnrollmentResponseDto> {
        const userId = req.user.sub

        const result = await this.enrollmentsService.create(userId, data)

        return result
    }


    @ApiBearerAuth()
    @ApiOperation({
        summary: "Добавление тарифа оплаты к записи на занятие",
    })
    @ApiParam({
        name: "enrollmentId",
        required: true,
        description: "ID записи на занятие",
        example: 1,
    })
    @ApiBody({
        description: "Данные для добавления тарифа оплаты",
        required: true,
        type: CreateEnrollmentSubscriptionBodyDto,
    })
    @ApiOkResponse({
        description: "Данные добавленного тарифа",
        type: SubscriptionResponseDto,
    })
    @Post(":enrollmentId")
    async createSubscription(
        @Request() req,
        @Param("enrollmentId", ParseIntPipe) enrollmentId: number,
        @Body() data: CreateEnrollmentSubscriptionBodyDto,
    ): Promise<SubscriptionResponseDto> {
        const userId = req.user.sub

        const result = await this.enrollmentsService.createSubscription(userId, enrollmentId, data)

        return result
    }


    @ApiBearerAuth()
    @ApiOperation({
        summary: "Получениe всех созданных записей",
    })
    @ApiOkResponse({
        description: "Список записей на занятия",
        type: EnrollmentListResponseDto,
    })
    @Get()
    async findAll(
        @Request() req,
        @Query() query: GetEnrollmentListQueryDto,
    ): Promise<EnrollmentListResponseDto> {
        const userId = req.user.sub

        const result = await this.enrollmentsService.findAll(userId, query)

        return result
    }


    @ApiBearerAuth()
    @ApiOperation({
        summary: "Получение записи на занятие по ID",
    })
    @ApiParam({
        name: "enrollmentId",
        required: true,
        description: "ID записи на занятие",
        example: 1,
    })
    @ApiOkResponse({
        description: "Данные записи на занятие",
        type: EnrollmentDetailedResponseDto,
    })
    @Get(":enrollmentId")
    async findById(
        @Request() req,
        @Param("enrollmentId", ParseIntPipe) enrollmentId: number,
    ): Promise<EnrollmentDetailedResponseDto> {
        const userId = req.user.sub

        const result = await this.enrollmentsService.findById(userId, enrollmentId)

        return result
    }


    @ApiBearerAuth()
    @ApiOperation({
        summary: "Получение всех абонементов по записи",
    })
    @ApiParam({
        name: "enrollmentId",
        required: true,
        description: "ID записи на занятие",
        example: 1,
    })
    @ApiOkResponse({
        description: "Данные абонементов записи",
        type: [EnrollmentSubscriptionResponseDto],
    })
    @Get(":enrollmentId/subscriptions")
    async findAllSubscriptionsByEnrollmentId(
        @Request() req,
        @Param("enrollmentId", ParseIntPipe) enrollmentId: number,
    ): Promise<EnrollmentSubscriptionResponseDto[]> {
        const userId = req.user.sub

        const result = await this.enrollmentsService.findAllSubscriptionsByEnrollmentId(userId, enrollmentId)

        return result
    }


    @ApiBearerAuth()
    @ApiOperation({
        summary: "Отмена записи на занятие",
    })
    @ApiParam({
        name: "enrollmentId",
        required: true,
        description: "ID записи на занятие",
        example: 1,
    })
    @ApiOkResponse({
        description: "Сообщение об удачном удалении ребенка",
        type: MessageResponseDto,
    })
    @Delete(":enrollmentId")
    async remove(
        @Param("enrollmentId", ParseIntPipe) enrollmentId: number,
        @Request() req,
    ): Promise<MessageResponseDto> {
        const userId = req.user.sub

        await this.enrollmentsService.delete(userId, enrollmentId)

        return {
            message: "Enrollment deleted successfully",
        }
    }
}