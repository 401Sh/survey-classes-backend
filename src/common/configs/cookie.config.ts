import { CookieOptions } from "express"
import { REFRESH_TOKEN_COOKIE_TTL } from "../constants/jwt-token.constant"

const isCookieSecured = process.env.NODE_ENV === "production"

export const REFRESH_COOKIE_NAME = "refreshToken"

export const REFRESH_COOKIE_OPTIONS: CookieOptions = {
    httpOnly: true,
    secure: isCookieSecured,
    // sameSite: "lax",
    maxAge: REFRESH_TOKEN_COOKIE_TTL,
    path: "/api/v1/auth",
}