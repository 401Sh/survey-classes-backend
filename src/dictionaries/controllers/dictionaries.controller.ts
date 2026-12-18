import { Controller, Get } from "@nestjs/common"
import { DictionariesService } from "../services/dictionaries.service"
import { ApiOkResponse, ApiOperation } from "@nestjs/swagger"
import { Public } from "src/common/decorators/public.decorator"
import { CategoryResponseDto } from "../dto"

@Controller("dictionaries")
export class DictionariesController {
    constructor(private dictionariesService: DictionariesService) {}

    @ApiOperation({
        summary: "Получение списка категорий",
    })
    @ApiOkResponse({
        description: "Список категорий",
        type: CategoryResponseDto,
        isArray: true,
    })
    @Public()
    @Get("categories")
    async findAllCategories(): Promise<CategoryResponseDto[]> {
        return this.dictionariesService.findAllCategories()
    }
}