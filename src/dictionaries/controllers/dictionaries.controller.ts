import { Controller, Get } from "@nestjs/common"
import { DictionariesService } from "../services/dictionaries.service"
import { ApiOperation } from "@nestjs/swagger"
import { Public } from "src/common/decorators/public.decorator"

@Controller("dictionaries")
export class DictionariesController {
    constructor(private dictionariesService: DictionariesService) {}

    @ApiOperation({
        summary: "Получение списка категорий",
    })
    @Public()
    @Get("categories")
    async findAllCategories() {
        return this.dictionariesService.findAllCategories()
    }
}