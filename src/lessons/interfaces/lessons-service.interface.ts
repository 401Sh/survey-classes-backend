import { GetLessonListQueryDto } from "../dto/get-lesson-list-query.dto"
import {
    GetScheduleOverrideQueryDto,
    LessonListResponseDto,
    LessonResponseDto,
    LessonScheduleResponseDto,
    PricingTierResponseDto,
} from "../dto"

export interface ILessonsService {
    findAll(query: GetLessonListQueryDto): Promise<LessonListResponseDto>
    findById(id: number): Promise<LessonResponseDto>
    findSchedulesByLessonId(lessonId: number, query: GetScheduleOverrideQueryDto): Promise<LessonScheduleResponseDto>
    findPricingTiersByLessonId(lessonId: number): Promise<PricingTierResponseDto[]>
}