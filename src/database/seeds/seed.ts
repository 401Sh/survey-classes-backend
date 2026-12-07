import { DataSource } from "typeorm"
import { mkdir, writeFile } from "fs/promises"
import { dirname, join } from "path"
import * as argon2 from "argon2"
import { dataSourceOptions } from "../../common/configs/typeorm.config"
import { UserEntity } from "src/users/entities/user.entity"
import { UserChildEntity } from "src/users/entities/user-child.entity"
import { UserRole } from "src/users/enums/user-role.enum"
import { CodeVerificationEntity } from "src/auth/entities/code-verification.entity"
import { VerificationType } from "src/auth/enums/verification-type.enum"
import { CategoryEntity } from "src/dictionaries/entities/category.entity"
import { LessonEntity } from "src/lessons/entities/lesson.entity"
import { LessonPricingTierEntity } from "src/lessons/entities/lesson-pricing-tier.entity"
import { LessonWeeklySlotEntity } from "src/lessons/entities/lesson-weekly-slot.entity"
import { LessonScheduleOverrideEntity } from "src/lessons/entities/lesson-schedule-override.entity"
import { LessonImageEntity } from "src/lessons/entities/lesson-image.entity"
import { EnrollmentMode } from "src/lessons/enums/enrollment-mode.enum"
import { DayOfWeek } from "src/lessons/enums/day-of-week.enum"
import { ScheduleOverrideStatus } from "src/lessons/enums/schedule-override-status.enum"
import { EnrollmentEntity } from "src/enrollments/entities/enrollment.entity"
import { SubscriptionEntity } from "src/enrollments/entities/subscription.entity"
import { AttendanceEntity } from "src/enrollments/entities/attendance.entity"
import { EnrollmentStatus } from "src/enrollments/enums/enrollment-status.enum"
import { PaymentStatus } from "src/enrollments/enums/payment-status.enum"
import {
    createPlaceholderPng,
    daysAgo,
    daysAhead,
    daysFromToday,
    lastWeekday,
    nextWeekday,
} from "./seed-helpers"

/**
 * Test data for local development and frontend testing.
 *
 *   npm run db:seed                 - fill an EMPTY database
 *   npm run db:seed:fresh           - wipe ALL data tables, then fill
 *   npm run db:seed -- --bulk       - additionally generate 24 lessons (to test pagination)
 *
 * All accounts have the same password, see PASSWORD below.
 */

const PASSWORD = "Password123!"
const EMAIL_CODE = "123456"
const BULK_LESSONS_COUNT = 24

const args = process.argv.slice(2)
const isFresh = args.includes("--fresh")
const isBulk = args.includes("--bulk")

const mediaRoot = process.env.MEDIA_ROOT_PATH || "uploads"

const PLACEHOLDER_COLORS: [number, number, number][] = [
    [96, 165, 250], [244, 114, 182], [52, 211, 153], [251, 191, 36],
    [167, 139, 250], [248, 113, 113], [45, 212, 191], [251, 146, 60],
]


async function wipeAllTables(dataSource: DataSource) {
    // FOREIGN_KEY_CHECKS is a per-connection setting, so one queryRunner is used for the whole wipe
    const queryRunner = dataSource.createQueryRunner()
    await queryRunner.connect()

    try {
        await queryRunner.query("SET FOREIGN_KEY_CHECKS = 0")
        // entityMetadatas includes junction tables (lessons <-> categories); migrations table is not touched
        for (const metadata of dataSource.entityMetadatas) {
            await queryRunner.query(`TRUNCATE TABLE \`${metadata.tableName}\``)
        }
        await queryRunner.query("SET FOREIGN_KEY_CHECKS = 1")
    } finally {
        await queryRunner.release()
    }
}


async function seed(dataSource: DataSource) {
    const { manager } = dataSource
    const hashedPassword = await argon2.hash(PASSWORD)

    // ---------------------------------------------------------------- users
    const [admin, moderator, anna, petr, olga, newcomer] = await manager.save(UserEntity, [
        { email: "admin@example.com", password: hashedPassword, firstName: "Админ", secondName: "Админов", role: UserRole.ADMIN, isEmailVerified: true },
        { email: "moderator@example.com", password: hashedPassword, firstName: "Мария", secondName: "Модераторова", role: UserRole.MODERATOR, isEmailVerified: true },
        { email: "anna@example.com", password: hashedPassword, firstName: "Анна", secondName: "Иванова", role: UserRole.USER, isEmailVerified: true },
        { email: "petr@example.com", password: hashedPassword, firstName: "Пётр", secondName: "Сидоров", role: UserRole.USER, isEmailVerified: true },
        { email: "olga@example.com", password: hashedPassword, firstName: "Ольга", secondName: "Смирнова", role: UserRole.USER, isEmailVerified: true },
        { email: "unverified@example.com", password: hashedPassword, firstName: "Иван", secondName: "Новиков", role: UserRole.USER, isEmailVerified: false },
    ])

    // pending e-mail confirmation for the unverified user (code is stored hashed, like in AuthService)
    await manager.save(CodeVerificationEntity, {
        code: await argon2.hash(EMAIL_CODE),
        type: VerificationType.EMAIL,
        expiresAt: daysAhead(1),
        user: newcomer,
    })

    // ------------------------------------------------------------- children
    const [masha, sasha, misha, liza, dima, katya] = await manager.save(UserChildEntity, [
        { firstName: "Маша", secondName: "Иванова", birthDate: new Date(2018, 2, 14), user: anna },
        { firstName: "Саша", secondName: "Иванов", birthDate: new Date(2015, 8, 2), user: anna },
        { firstName: "Миша", secondName: "Сидоров", birthDate: new Date(2019, 5, 21), user: petr },
        { firstName: "Лиза", secondName: "Смирнова", birthDate: new Date(2012, 10, 5), user: olga },
        { firstName: "Дима", secondName: "Смирнов", birthDate: new Date(2017, 0, 30), user: olga },
        { firstName: "Катя", secondName: "Смирнова", birthDate: new Date(2020, 6, 12), user: olga },
    ])

    // ----------------------------------------------------------- categories
    const [dance, drawing, music, sport, programming, languages] = await manager.save(CategoryEntity, [
        { name: "Танцы" },
        { name: "Рисование" },
        { name: "Музыка" },
        { name: "Спорт" },
        { name: "Программирование" },
        { name: "Иностранные языки" },
    ])

    // -------------------------------------------------------------- lessons
    const [watercolor, dancing, scratch, piano, english, football, vocalDraft, archived] =
        await manager.save(LessonEntity, [
            {
                name: "Акварель для начинающих",
                description: "Знакомство с акварелью: техники, смешивание цветов, первые пейзажи. Все материалы предоставляются.",
                isActive: true, minAge: 6, teacher: "Елена Петрова",
                startsAt: daysFromToday(-30), endsAt: daysFromToday(150),
                enrollmentMode: EnrollmentMode.AUTO, createdBy: admin, categories: [drawing],
            },
            {
                name: "Современные танцы",
                description: "Хип-хоп и контемпорари для школьников. Занятия в небольших группах до 12 человек.",
                isActive: true, minAge: 7, teacher: "Алексей Громов",
                startsAt: daysFromToday(-60),
                enrollmentMode: EnrollmentMode.MANUAL, createdBy: admin, categories: [dance, sport],
            },
            {
                name: "Юный программист (Scratch)",
                description: "Создаём свои первые игры и мультфильмы в визуальной среде Scratch.",
                isActive: true, minAge: 8, teacher: "Дмитрий Орлов",
                startsAt: daysFromToday(14), endsAt: daysFromToday(120),
                enrollmentMode: EnrollmentMode.MANUAL, createdBy: moderator, categories: [programming],
            },
            {
                name: "Фортепиано для детей",
                description: "Индивидуальные занятия: постановка рук, нотная грамота, разучивание любимых мелодий.",
                isActive: true, minAge: 5, teacher: "Ирина Ларина",
                enrollmentMode: EnrollmentMode.AUTO, createdBy: moderator, categories: [music],
            },
            {
                name: "Английский для малышей",
                description: "Игровой формат: песни, мультфильмы и сказки на английском языке.",
                isActive: true, minAge: 4, teacher: "Ольга Беляева",
                startsAt: daysFromToday(-10), endsAt: daysFromToday(80),
                enrollmentMode: EnrollmentMode.AUTO, createdBy: admin, categories: [languages],
            },
            {
                name: "Футбольная секция",
                description: "Тренировки на открытом поле, участие в турнирах между секциями.",
                isActive: true, minAge: 9, teacher: "Сергей Михайлов",
                enrollmentMode: EnrollmentMode.MANUAL, createdBy: admin, categories: [sport],
            },
            {
                // inactive lesson: visible only in manage endpoints
                name: "Вокальная студия (черновик)",
                description: "Набор в группу пока не открыт.",
                isActive: false, minAge: 7, teacher: "Анастасия Звонарёва",
                enrollmentMode: EnrollmentMode.MANUAL, createdBy: moderator, categories: [music],
            },
            {
                // soft-deleted lesson: must not appear anywhere
                name: "Архивный кружок",
                description: "Удалённое занятие для проверки soft delete.",
                isActive: true, minAge: 6,
                enrollmentMode: EnrollmentMode.MANUAL, createdBy: admin, categories: [drawing],
                deletedAt: daysAgo(5),
            },
        ])

    // --------------------------------------------------------- pricing tiers
    const tier = (lesson: LessonEntity, label: string, price: number, sessionsCount: number, extra: Partial<LessonPricingTierEntity> = {}) =>
        ({ lesson, label, price, sessionsCount, isActive: true, ...extra })

    const tiers = await manager.save(LessonPricingTierEntity, [
        tier(watercolor, "Разовое занятие", 600, 1),
        tier(watercolor, "Абонемент 4 занятия", 2200, 4),
        tier(watercolor, "Абонемент 8 занятий", 4000, 8),
        tier(watercolor, "Акция прошлого сезона", 3000, 8, { isActive: false }),

        tier(dancing, "Пробное занятие", 300, 1),
        tier(dancing, "Абонемент 8 занятий", 3600, 8),
        tier(dancing, "Абонемент 16 занятий", 6400, 16),

        tier(scratch, "Курс 8 занятий", 5000, 8),
        tier(scratch, "Курс 16 занятий", 9000, 16),

        tier(piano, "Старый абонемент", 3000, 4, { isActive: false, deletedAt: daysAgo(40) }),
        tier(piano, "Разовое занятие", 1000, 1),
        tier(piano, "Абонемент 4 занятия", 3600, 4),

        tier(english, "Разовое занятие", 500, 1),
        tier(english, "Абонемент 8 занятий", 3200, 8),

        tier(football, "Месяц (8 тренировок)", 2800, 8),

        tier(vocalDraft, "Разовое занятие", 700, 1),
        tier(archived, "Разовое занятие", 400, 1),
    ])

    const tierOf = (lesson: LessonEntity, label: string) =>
        tiers.find((item) => item.lesson.id === lesson.id && item.label === label)!

    // --------------------------------------------------------- weekly slots
    const slot = (lesson: LessonEntity, dayOfWeek: DayOfWeek, startTime: string, durationMinutes: number, address: string, isActive = true) =>
        ({ lesson, dayOfWeek, startTime, durationMinutes, address, isActive })

    await manager.save(LessonWeeklySlotEntity, [
        slot(watercolor, DayOfWeek.TUESDAY, "16:00:00", 60, "Москва, ул. Тверская, 10, студия 3"),
        slot(watercolor, DayOfWeek.THURSDAY, "16:00:00", 60, "Москва, ул. Тверская, 10, студия 3"),

        slot(dancing, DayOfWeek.MONDAY, "18:00:00", 90, "Москва, ул. Арбат, 22, танцевальный зал"),
        slot(dancing, DayOfWeek.WEDNESDAY, "18:00:00", 90, "Москва, ул. Арбат, 22, танцевальный зал"),
        slot(dancing, DayOfWeek.SATURDAY, "11:00:00", 90, "Москва, ул. Арбат, 22, танцевальный зал", false),

        slot(scratch, DayOfWeek.SATURDAY, "12:00:00", 90, "Москва, Ленинский пр-т, 45, IT-класс"),

        slot(piano, DayOfWeek.FRIDAY, "17:30:00", 45, "Москва, Большая Никитская, 13, музыкальная школа"),
        slot(piano, DayOfWeek.SUNDAY, "11:00:00", 45, "Москва, Большая Никитская, 13, музыкальная школа"),

        slot(english, DayOfWeek.MONDAY, "10:00:00", 45, "Москва, ул. Арбат, 22, класс 5"),
        slot(english, DayOfWeek.WEDNESDAY, "10:00:00", 45, "Москва, ул. Арбат, 22, класс 5"),
        slot(english, DayOfWeek.FRIDAY, "10:00:00", 45, "Москва, ул. Арбат, 22, класс 5"),

        slot(football, DayOfWeek.TUESDAY, "19:00:00", 90, "Москва, стадион «Заря», поле 2"),
        slot(football, DayOfWeek.THURSDAY, "19:00:00", 90, "Москва, стадион «Заря», поле 2"),

        slot(vocalDraft, DayOfWeek.WEDNESDAY, "17:00:00", 60, "Москва, ул. Мясницкая, 7"),
        slot(archived, DayOfWeek.MONDAY, "15:00:00", 60, "Москва, ул. Мясницкая, 7"),
    ])

    // ---------------------------------------------------- schedule overrides
    await manager.save(LessonScheduleOverrideEntity, [
        { lesson: watercolor, date: nextWeekday(DayOfWeek.TUESDAY), status: ScheduleOverrideStatus.CANCELLED, note: "Преподаватель на больничном" },
        {
            lesson: watercolor, date: nextWeekday(DayOfWeek.THURSDAY), status: ScheduleOverrideStatus.MOVED,
            startTime: "18:00:00", address: "Москва, ул. Тверская, 10, студия 1", note: "Перенос из-за ремонта студии 3",
        },
        { lesson: dancing, date: nextWeekday(DayOfWeek.MONDAY, 1), status: ScheduleOverrideStatus.CANCELLED, note: "Праздничный день" },
        {
            lesson: english, date: nextWeekday(DayOfWeek.FRIDAY), status: ScheduleOverrideStatus.MOVED,
            startTime: "12:00:00", address: "Москва, ул. Арбат, 22, класс 2",
        },
        // past override
        { lesson: football, date: lastWeekday(DayOfWeek.TUESDAY), status: ScheduleOverrideStatus.CANCELLED, note: "Дождь, поле закрыто" },
    ])

    // --------------------------------------------------------------- images
    // DB rows + real placeholder files in MEDIA_ROOT_PATH, so URLs like /uploads/lessons/1/seed-0.png open
    const imagesPlan: [LessonEntity, number][] = [
        [watercolor, 3], [dancing, 2], [scratch, 1], [piano, 2], [english, 1], [football, 1],
    ]

    const images: Partial<LessonImageEntity>[] = []

    for (const [lesson, count] of imagesPlan) {
        for (let position = 0; position < count; position++) {
            const path = `lessons/${lesson.id}/seed-${position}.png`
            const color = PLACEHOLDER_COLORS[(lesson.id + position) % PLACEHOLDER_COLORS.length]
            const absolutePath = join(process.cwd(), mediaRoot, path)

            await mkdir(dirname(absolutePath), { recursive: true })
            await writeFile(absolutePath, createPlaceholderPng(800, 600, color))

            images.push({ lesson, path, position })
        }
    }

    await manager.save(LessonImageEntity, images)

    // ---------------------------------------------------------- enrollments
    // status follows the lesson mode: AUTO lessons -> active immediately, MANUAL -> pending until approval
    const enroll = (user: UserEntity, child: UserChildEntity, lesson: LessonEntity, status: EnrollmentStatus, daysBack: number) => ({
        user, child, lesson, status,
        enrolledAt: daysAgo(daysBack),
        isConsented: true,
        consentedAt: daysAgo(daysBack),
    })

    const enrollments = await manager.save(EnrollmentEntity, [
        enroll(anna, masha, watercolor, EnrollmentStatus.ACTIVE, 28),
        enroll(anna, masha, english, EnrollmentStatus.ACTIVE, 9),
        enroll(anna, masha, dancing, EnrollmentStatus.PENDING, 2),

        enroll(anna, sasha, dancing, EnrollmentStatus.ACTIVE, 55),
        enroll(anna, sasha, football, EnrollmentStatus.PENDING, 1),

        enroll(petr, misha, piano, EnrollmentStatus.ACTIVE, 20),
        enroll(petr, misha, watercolor, EnrollmentStatus.SUSPENDED, 25),

        enroll(olga, liza, dancing, EnrollmentStatus.ACTIVE, 50),
        enroll(olga, liza, scratch, EnrollmentStatus.PENDING, 3),
        enroll(olga, liza, football, EnrollmentStatus.ACTIVE, 15),

        enroll(olga, dima, scratch, EnrollmentStatus.PENDING, 3),
        enroll(olga, dima, football, EnrollmentStatus.PENDING, 4),
        enroll(olga, dima, watercolor, EnrollmentStatus.ACTIVE, 27),

        enroll(olga, katya, english, EnrollmentStatus.ACTIVE, 8),
        enroll(olga, katya, piano, EnrollmentStatus.SUSPENDED, 30),
    ])

    const enrollmentOf = (child: UserChildEntity, lesson: LessonEntity) =>
        enrollments.find((item) => item.child.id === child.id && item.lesson.id === lesson.id)!

    // -------------------------------------------- subscriptions + attendances
    // invariants kept the same as in the services:
    //   sessionsLeft = sessionsTotal - number of attendances with isPresent
    //   isActive = sessionsLeft > 0 (and false after refund)
    interface SubscriptionPlan {
        enrollment: EnrollmentEntity
        tier: LessonPricingTierEntity
        payment: PaymentStatus
        present: number
        absent?: number
        createdDaysAgo: number
    }

    const createSubscription = async ({ enrollment, tier, payment, present, absent = 0, createdDaysAgo }: SubscriptionPlan) => {
        const sessionsLeft = Math.max(tier.sessionsCount - present, 0)
        const isPaid = payment !== PaymentStatus.UNPAID
        const isRefunded = payment === PaymentStatus.REFUNDED

        const subscription = await manager.save(SubscriptionEntity, {
            enrollment,
            pricingTier: tier,
            isActive: !isRefunded && sessionsLeft > 0,
            paymentStatus: payment,
            priceSnapshot: tier.price,
            paidAmount: isPaid ? tier.price : 0,
            paidAt: isPaid ? daysAgo(createdDaysAgo) : null,
            refundedAmount: isRefunded ? tier.price : undefined,
            refundedAt: isRefunded ? daysAgo(Math.max(createdDaysAgo - 2, 0)) : undefined,
            sessionsTotal: tier.sessionsCount,
            sessionsLeft,
        })

        // weekly attendances in the past, the most recent one is a week ago
        const total = present + absent
        const attendances = Array.from({ length: total }, (_, index) => {
            const isPresent = index < present
            return {
                subscription,
                date: daysFromToday(-7 * (total - index)),
                isPresent,
                note: isPresent ? undefined : "Болел",
            }
        })

        if (attendances.length) await manager.save(AttendanceEntity, attendances)

        return subscription
    }

    // subscriptions exist only for ACTIVE enrollments (pending and suspended ones have none)
    await createSubscription({ enrollment: enrollmentOf(masha, watercolor), tier: tierOf(watercolor, "Абонемент 8 занятий"), payment: PaymentStatus.PAID, present: 3, createdDaysAgo: 28 })
    // finished subscription: all sessions used, isActive = false
    await createSubscription({ enrollment: enrollmentOf(masha, watercolor), tier: tierOf(watercolor, "Разовое занятие"), payment: PaymentStatus.PAID, present: 1, createdDaysAgo: 35 })
    await createSubscription({ enrollment: enrollmentOf(masha, english), tier: tierOf(english, "Абонемент 8 занятий"), payment: PaymentStatus.UNPAID, present: 0, createdDaysAgo: 9 })
    await createSubscription({ enrollment: enrollmentOf(sasha, dancing), tier: tierOf(dancing, "Абонемент 8 занятий"), payment: PaymentStatus.PAID, present: 4, absent: 1, createdDaysAgo: 40 })
    await createSubscription({ enrollment: enrollmentOf(misha, piano), tier: tierOf(piano, "Абонемент 4 занятия"), payment: PaymentStatus.REFUNDED, present: 0, createdDaysAgo: 15 })
    await createSubscription({ enrollment: enrollmentOf(liza, dancing), tier: tierOf(dancing, "Абонемент 16 занятий"), payment: PaymentStatus.PAID, present: 6, absent: 1, createdDaysAgo: 50 })
    await createSubscription({ enrollment: enrollmentOf(liza, football), tier: tierOf(football, "Месяц (8 тренировок)"), payment: PaymentStatus.UNPAID, present: 0, createdDaysAgo: 15 })
    await createSubscription({ enrollment: enrollmentOf(dima, watercolor), tier: tierOf(watercolor, "Абонемент 4 занятия"), payment: PaymentStatus.PAID, present: 2, createdDaysAgo: 27 })
    await createSubscription({ enrollment: enrollmentOf(katya, english), tier: tierOf(english, "Разовое занятие"), payment: PaymentStatus.PAID, present: 0, createdDaysAgo: 8 })

    // ----------------------------------------------------------------- bulk
    if (isBulk) {
        const categories = [dance, drawing, music, sport, programming, languages]

        for (let index = 1; index <= BULK_LESSONS_COUNT; index++) {
            const number = String(index).padStart(2, "0")

            const lesson = await manager.save(LessonEntity, {
                name: `Тестовый кружок ${number}`,
                description: `Автоматически созданное занятие №${index} для проверки пагинации и фильтров.`,
                isActive: true,
                minAge: 4 + (index % 8),
                teacher: `Преподаватель ${number}`,
                enrollmentMode: index % 2 ? EnrollmentMode.AUTO : EnrollmentMode.MANUAL,
                createdBy: admin,
                categories: [categories[index % categories.length]],
            })

            await manager.save(LessonPricingTierEntity, [
                tier(lesson, "Разовое занятие", 400 + index * 10, 1),
                tier(lesson, "Абонемент 8 занятий", 2400 + index * 50, 8),
            ])

            await manager.save(LessonWeeklySlotEntity, slot(
                lesson,
                ((index % 7) + 1) as DayOfWeek,
                `${String(9 + (index % 10)).padStart(2, "0")}:00:00`,
                60,
                `Москва, ул. Тестовая, ${index}`,
            ))
        }
    }
}


async function main() {
    if (process.env.NODE_ENV === "production") {
        throw new Error("Seeding is disabled when NODE_ENV=production")
    }

    const dataSource = new DataSource(dataSourceOptions)
    await dataSource.initialize()

    try {
        console.log(`Database: ${dataSourceOptions.database} @ ${(dataSourceOptions as any).host}`)

        if (isFresh) {
            console.log("--fresh: wiping all tables...")
            await wipeAllTables(dataSource)
        } else if ((await dataSource.getRepository(UserEntity).count()) > 0) {
            console.log("Database is not empty, nothing done. Use `npm run db:seed:fresh` to wipe and re-seed.")
            return
        }

        await seed(dataSource)

        console.log("\nSeed completed.\n")
        console.log(`All accounts use the password: ${PASSWORD}`)
        console.table([
            { email: "admin@example.com", role: "admin" },
            { email: "moderator@example.com", role: "moderator" },
            { email: "anna@example.com", role: "user (2 children, 3 enrollments for Masha)" },
            { email: "petr@example.com", role: "user (1 child)" },
            { email: "olga@example.com", role: "user (3 children)" },
            { email: "unverified@example.com", role: `user, e-mail not confirmed (code: ${EMAIL_CODE})` },
        ])
    } finally {
        await dataSource.destroy()
    }
}

main().catch((error) => {
    console.error(error)
    process.exit(1)
})