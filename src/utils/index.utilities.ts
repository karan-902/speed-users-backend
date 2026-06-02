import jwt from "jsonwebtoken";
import { Request } from "express";
import { FilterListQuery, TPaginatedPayload } from "./index.types";

export class JwtUtilities {
    static async verifyToken(token: string, secret: string) {
        return jwt.verify(token, secret);
    }
}
export const getUserId = (request: Request): string => {
    return String(request.user?.id);
};

export default class IndexUtilities {
    static preparePaginatedResponse<T extends { created_at: any }, R>({
        data,
        limit,
        mapper,
    }: TPaginatedPayload<T, R>) {
        if (!data?.length) {
            return { has_more: false, object: "list", data: [], page_id: null };
        }
        const has_more = data.length > limit;
        const paginated_data = has_more ? data.slice(0, limit) : data;
        const ending_before = paginated_data[paginated_data.length - 1];
        const page_id =
            ending_before?.created_at !== null
                ? Number(ending_before?.created_at)
                : null;
        return {
            has_more,
            object: "list",
            data: paginated_data.map(mapper),
            page_id,
        };
    }
}
