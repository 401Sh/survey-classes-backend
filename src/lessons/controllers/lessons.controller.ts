import { Controller, Get, Param, ParseIntPipe, Query } from "@nestjs/common"
import { LessonsService } from "../services/lessons.service"
import { Public } from "src/common/decorators/public.decorator"
import { ApiOkResponse, ApiOperation, ApiParam } from "@nestjs/swagger"
import {
    GetLessonListQueryDto,
    GetScheduleOverrideQueryDto,
    LessonListResponseDto,
    LessonResponseDto,
    LessonScheduleResponseDto,
    PricingTierResponseDto,
} from "../dto"

@Controller("lessons")
export class LessonsController {
    constructor(private lessonService: LessonsService) {}

    @ApiOperation({
        summary: "Получение всех существующих занятий",
    })
    @ApiOkResponse({
        description: "Список занятий",
        type: LessonListResponseDto,
    })
    @Public()
    @Get()
    async findAll(@Query() query: GetLessonListQueryDto): Promise<LessonListResponseDto> {
        const result = await this.lessonService.findAll(query)

        return result
    }


    @ApiOperation({
        summary: "Получение занятия по ID",
    })
    @ApiParam({
        name: "lessonId",
        required: true,
        description: "ID занятия",
        example: 1,
    })
    @ApiOkResponse({
        description: "Найденное занятие",
        type: LessonResponseDto,
    })
    @Public()
    @Get(":lessonId")
    async findById(@Param("lessonId", ParseIntPipe) lessonId: number): Promise<LessonResponseDto> {
        const result = await this.lessonService.findById(lessonId)

        return result
    }


    @ApiOperation({
        summary: "Получение расписания занятий по дням недели и временных изменений расписания",
    })
    @ApiParam({
        name: "lessonId",
        required: true,
        description: "ID занятия",
        example: 1,
    })
    @ApiOkResponse({
        description: "Список расписания занятия по дням недели и список временных изменений расписания",
        type: LessonScheduleResponseDto,
    })
    @Public()
    @Get(":lessonId/schedules")
    async findSchedulesByLessonId(
        @Param("lessonId", ParseIntPipe) lessonId: number,
        @Query() query: GetScheduleOverrideQueryDto,
    ): Promise<LessonScheduleResponseDto> {
        const result = await this.lessonService.findSchedulesByLessonId(lessonId, query)

        return result
    }


    @ApiOperation({
        summary: "Получение всех цен занятий",
    })
    @ApiParam({
        name: "lessonId",
        required: true,
        description: "ID занятия",
        example: 1,
    })
    @ApiOkResponse({
        description: "Список тарифов",
        type: PricingTierResponseDto,
        isArray: true,
    })
    @Public()
    @Get(":lessonId/pricing-tiers")
    async findPricingTiersByLessonId(
        @Param("lessonId", ParseIntPipe) lessonId: number
    ): Promise<PricingTierResponseDto[]> {
        const result = await this.lessonService.findPricingTiersByLessonId(lessonId)

        return result
    }
}