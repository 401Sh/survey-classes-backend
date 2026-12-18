import { UpdateUserBodyDto, UserResponseDto } from "../dto"

export interface IUsersService {
    findById(id: number): Promise<UserResponseDto>
    updateName(userId: number, data: UpdateUserBodyDto): Promise<void>
}