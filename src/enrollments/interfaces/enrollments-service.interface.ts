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

export interface IEnrollmentsService {
    create(userId: number, data: CreateEnrollmentBodyDto): Promise<EnrollmentResponseDto>
    createSubscription(
        userId: number,
        enrollmentId: number,
        data: CreateEnrollmentSubscriptionBodyDto,
    ): Promise<SubscriptionResponseDto>
    findAll(userId: number, query: GetEnrollmentListQueryDto): Promise<EnrollmentListResponseDto>
    findById(userId: number, enrollmentId: number): Promise<EnrollmentDetailedResponseDto>
    findAllSubscriptionsByEnrollmentId(
        userId: number,
        enrollmentId: number
    ): Promise<EnrollmentSubscriptionResponseDto[]>
    delete(userId: number, enrollmentId: number): Promise<void>
}