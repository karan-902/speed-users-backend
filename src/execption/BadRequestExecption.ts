import { HttpExecption } from "./httpExpecption";

export class BadRequestExpection extends HttpExecption {
    constructor(
        public statusCode: number,
        public message: string,
        public type: string = "invalid request",
    ) {
        super(statusCode, message, type, new Error().stack as string);
    }
}
