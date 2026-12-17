# Survey courses backend - NestJS + TypeScript + TypeORM

## Цель проекта

Бэкенд, для образовательной организации, предоставляющий данные о занятиях и бизнес-логику для записи на них детей 

## Задачи

- [X] Информация о курсах (занятия, расписание, цены, категории)
- [X] Система регистрации и авторизации по почте
- [X] Управление профилем и детьми пользователя
- [X] Подача заявок на занятия
- [X] Управление заявками администратором (одобрение, отклонение, блокировка)
- [X] Управление записями на занятия и абонементами
- [X] Учёт посещаемости и списание занятий из абонемента
- [X] Управление оплатой записей
- [X] Справочники (категории занятий)
- [X] Swagger документация
- [X] Загрузка изображений для занятий
- [X] Защита от троттлинга

## Технологии

- **TypeScript** — статическая типизация для повышения надёжности кода
- **NestJS** — фреймворк для построения серверных приложений
- **TypeORM** — ORM для работы с базой данных
- **MariaDB** — реляционная база данных
- **Passport.js + JWT** — аутентификация и авторизация
- **Nodemailer + Handlebars** — отправка писем с шаблонами
- **Argon2** — хэширование паролей и токенов
- **Swagger** — документация API
- **Docker** — контейнеризация БД и почтового сервера

## Установка

1. Клонировать репозиторий
```bash
git clone https://github.com/401Sh/survey-classes-backend.git
cd survey-courses-backend
```

2. Установить зависимости
```bash
npm install
```

3. Создать `.env` файл по образцу `.env.example`

Для генерации JWT секретов выполните команду дважды (для `JWT_ACCESS_SECRET` и `JWT_REFRESH_SECRET`):

```bash
node -e "console.log(require('crypto').randomBytes(256).toString('base64'))"
```

4. Запустить БД и почтовый сервер через Docker
```bash
docker compose -f docker-compose.db.yml -f docker-compose.dev.yml up -d
```

5. Выполнить миграцию для генерации таблиц в БД
```bash
npm run db:migrate
```

---
---

6. (Опционально) Заполнить БД тестовыми данными для разработки и тестирования фронтенда
```bash
# seed нельзя выполнить при NODE_ENV=production
npm run db:seed          # заполняет только пустую БД
npm run db:seed:fresh    # очищает ВСЕ таблицы и заполняет заново
npm run db:seed -- --bulk  # дополнительно создаёт 24 занятия для проверки пагинации
```
Пароль всех тестовых аккаунтов: `Password123!`

| Email | Роль |
|---|---|
| admin@example.com | admin |
| moderator@example.com | moderator |
| anna@example.com, petr@example.com, olga@example.com | user (с детьми, записями, абонементами) |
| unverified@example.com | user, почта не подтверждена (код подтверждения `123456`) |

Seed не запускается при `NODE_ENV=production`. Для картинок занятий создаются файлы-заглушки в `MEDIA_ROOT_PATH`.

---
---

### Запуск БД отдельно

```bash
docker compose -f docker-compose.db.yml up -d
```

### Режим разработки

6. Запустить приложение
```bash
npm run start:dev
```

### Продакшен

6. Скомпилировать приложение
```bash
npm run build
```

7. Запустить приложение
```bash
npm run start
```

API сервера доступен по адресу: `http://{HOST}:{PORT}/api/v1`  
Swagger документация доступна по адресу: `http://{HOST}:{PORT}/api/v1/docs`

### Запуск тестов

```bash
npm run test
```

## Запуск в Docker

1. Настроить .env по примеру example.docker.env

2. Запустить нужный docker compose одной из трех команд ниже

```bash
# запуск только контейнера с сервером
docker compose up -d --build

# запуск контейнера с сервером и базой данных
docker compose -f docker-compose.yml -f docker-compose.db.yml up -d --build

# запуск контейнера с сервером, базой данных и локальным окружением (mailhog и adminer)
docker compose -f docker-compose.yml -f docker-compose.db.yml -f docker-compose.dev.yml up -d --build
```

3. Выполнить миграцию для генерации таблиц в БД

```bash
docker compose exec app npm run db:migrate:docker
```

4. (Опционально) Заполнить БД тестовыми данными для разработки и тестирования фронтенда

```bash
# seed нельзя выполнить при NODE_ENV=production
docker compose exec app npm run db:seed:docker
```

## Структура БД

| Таблица | Описание |
|---|---|
| `users` | Пользователи (родители, модераторы, администраторы) |
| `children` | Дети пользователя |
| `code_verifications` | Коды подтверждения почты и сброса пароля |
| `refresh_sessions` | Сессии refresh токенов |
| `categories` | Категории занятий (справочник) |
| `lessons` | Занятия / курсы |
| `lesson_weekly_slots` | Типовое расписание занятия по дням недели |
| `lesson_schedule_overrides` | Исключения в расписании (отмена, перенос) |
| `lesson_pricing_tiers` | Тарифы занятия (разовое, абонемент) |
| `lesson_images` | Изображения занятия |
| `enrollments` | Записи на занятия (абонементы) |
| `subscriptions` | Выбранные пользователем тарифы занятий |
| `attendances` | Посещения занятий |

## Структура проекта

```
src/
├── auth/                  — авторизация и аутентификация
├── dictionaries/          — справочники
├── enrollments/           — записи на занятия, выбранные тарифы и посещения
├── lessons/               — занятия, расписание и тарифы
├── users/                 — пользователи и дети
├── mail/                  — отправка писем
│   └── templates/         — Handlebars шаблоны писем
├── media/                 — работа с файлами
└── common/                — общие утилиты и константы

example.env
example.docker.env
docker-compose.yml
tsconfig.json
package.json
vitest.config.ts
```

## Security — OWASP Top 10 Coverage

| # | Уязвимость | Статус |
|---|-----------|--------|
| A01 | Нарушение контроля доступа | Покрыто |
| A02 | Слабое шифрование | Покрыто |
| A03 | Инъекции (SQL, команды) | Покрыто |
| A04 | Небезопасное проектирование | Частично |
| A05 | Неправильная конфигурация | Покрыто |
| A06 | Устаревшие компоненты | Не покрыто |
| A07 | Ошибки аутентификации | Покрыто |
| A08 | Нарушение целостности данных | Частично |
| A09 | Недостаточное логирование | Частично |
| A10 | Подделка серверных запросов (SSRF) | Не покрыто |