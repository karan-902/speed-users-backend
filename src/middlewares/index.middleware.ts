import { type Request, type Response, type NextFunction } from "express";
import { HttpExecption } from "../execption/httpExpecption";
import { JwtUtilities } from "../utils/index.utilities";
import { jwtConfig } from "../configuration/env.configuration";
import { DecodedAccessToken } from "../utils/index.types";
import { validationResult } from "express-validator";
import { BadRequestExpection } from "../execption/BadRequestExecption";
import CommonUtilities from "../execption/CommonUtilities";
import {
    BAD_REQUEST,
    INVALID_ACCESS_TOKEN,
    INVALID_TOKEN,
    NOT_AUTHORIZED,
    SESSION_EXPIRED,
    SESSION_EXPIRED_TYPE,
} from "../constants/errorType.constants";

export class IndexMiddleware {
    static validate(request: Request, response: Response, next: NextFunction) {
        const errors = validationResult(request);
        if (!errors.isEmpty()) {
            const errorsMesages = errors.array();
            return response.status(BAD_REQUEST).json(errorsMesages);
        }
        return next();
    }
    static async authenticate(
        request: Request,
        response: Response,
        next: NextFunction,
    ) {
        const token = request.headers.authorization;
        try {
            const decodedAccessToken = (await JwtUtilities.verifyToken(
                token!,
                jwtConfig.accessTokenSecret,
            )) as DecodedAccessToken;
            request.user = decodedAccessToken;
            return next();
        } catch (error: any) {
            if (error.name === "TokenExpiredError") {
                return response.status(NOT_AUTHORIZED).json({
                    message: SESSION_EXPIRED,
                    type: SESSION_EXPIRED_TYPE,
                });
            }
            return response.status(NOT_AUTHORIZED).json({
                message: INVALID_ACCESS_TOKEN,
                code: INVALID_TOKEN,
            });
        }
    }
    static async errorHandler(
        error: Error,
        _request: Request,
        response: Response,
        _next: NextFunction,
    ) {
        if (error instanceof HttpExecption) {
            console.log(error.message);

            return response.status(error.statusCode).json({
                message: error.message,
                type: error.type,
            });
        }
        console.error(error.message);
        return response.status(500).json({
            message: error.message,
            type: "internal server error",
        });
    }
}
