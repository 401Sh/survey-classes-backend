import { ChildResponseDto, CreateChildBodyDto, UpdateChildBodyDto } from "../dto"

export interface IChildrenService {
    create(userId: number, data: CreateChildBodyDto): Promise<ChildResponseDto>
    findAll(userId: number): Promise<ChildResponseDto[]>
    findById(userId: number, childId: number): Promise<ChildResponseDto>
    update(userId: number, childId: number, data: UpdateChildBodyDto): Promise<void>
    delete(userId: number, childId: number): Promise<void>
}