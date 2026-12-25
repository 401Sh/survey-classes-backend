import { Injectable, Logger } from "@nestjs/common"
import { PassportStrategy } from "@nestjs/passport"
import { Strategy } from "passport-jwt"
import { JwtRefreshPayload } from "../types/jwt-payload.type"
import { Request } from "express"
import { ConfigService } from "@nestjs/config"

function extractRefreshToken(req: Request): string | null {
    if (req?.cookies?.refreshToken) {
        return req.cookies.refreshToken
    }

    const headerToken = req?.headers?.["x-refresh-token"]

    return typeof headerToken === "string" ? headerToken : null
}

@Injectable()
export class RefreshTokenStrategy extends PassportStrategy(Strategy, "jwt-refresh") {
    private static readonly logger = new Logger(RefreshTokenStrategy.name)

    constructor(private readonly configService: ConfigService) {
        const jwtSecret = configService.getOrThrow<string>("JWT_REFRESH_SECRET")

        super({
            jwtFromRequest: extractRefreshToken,
            secretOrKey: jwtSecret,
            ignoreExpiration: false,
            passReqToCallback: true,
        })
    }

    validate(req: Request, payload: JwtRefreshPayload) {
        const refreshToken = extractRefreshToken(req)
        return { ...payload, refreshToken }
    }
}