import { CategoryResponseDto } from "../dto"

export interface IDictionariesService {
    findAllCategories(): Promise<CategoryResponseDto[]>
}