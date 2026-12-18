import { CookieOptions } from "express"
import { REFRESH_TOKEN_TTL } from "../constants/jwt-token.constant"

export const REFRESH_COOKIE_NAME = "refreshToken"

export const REFRESH_COOKIE_OPTIONS: CookieOptions = {
    httpOnly: true,
    secure: true,
    // sameSite: "lax",
    maxAge: REFRESH_TOKEN_TTL,
    path: "/auth",
}