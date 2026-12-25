import { Injectable, Logger } from "@nestjs/common"
import { PassportStrategy } from "@nestjs/passport"
import { ExtractJwt, Strategy } from "passport-jwt"
import { JwtAccessPayload } from "../types/jwt-payload.type"
import { ConfigService } from "@nestjs/config"

@Injectable()
export class AccessTokenStrategy extends PassportStrategy(Strategy, "jwt") {
    private static readonly logger = new Logger(AccessTokenStrategy.name)

    constructor(private readonly configService: ConfigService) {
        const jwtSecret = configService.getOrThrow<string>("JWT_ACCESS_SECRET")

        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: jwtSecret,
            ignoreExpiration: false,
        })
    }
    
    validate(payload: JwtAccessPayload) {
        return payload
    }
}