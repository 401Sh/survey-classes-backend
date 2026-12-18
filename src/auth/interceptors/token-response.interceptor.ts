import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common"
import { Request, Response } from "express"
import { map, Observable } from "rxjs"
import { JWTTokensReturnDto } from "../dto"
import { REFRESH_COOKIE_NAME, REFRESH_COOKIE_OPTIONS } from "src/common/configs/cookie.config"

@Injectable()
export class TokenResponseInterceptor implements NestInterceptor<JWTTokensReturnDto, JWTTokensReturnDto> {
    intercept(
        context: ExecutionContext,
        next: CallHandler<JWTTokensReturnDto>,
    ): Observable<JWTTokensReturnDto> {
        const http = context.switchToHttp()
        const req = http.getRequest<Request>()
        const res = http.getResponse<Response>()

        const userAgent = req.headers["user-agent"] || ""
        const isReactNative = /okhttp|CFNetwork|Darwin/i.test(userAgent)
        const isMobile = Boolean(req.headers["x-refresh-token"]) || isReactNative

        return next.handle().pipe(
            map((tokens) => {
                if (isMobile || !tokens.refreshToken) {
                    return tokens
                }

                res.cookie(
                    REFRESH_COOKIE_NAME,
                    tokens.refreshToken,
                    REFRESH_COOKIE_OPTIONS)

                return {
                    accessToken: tokens.accessToken
                }
            }),
        )
    }
}