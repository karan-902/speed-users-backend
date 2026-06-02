import { JwtPayload as DefaultJwtPayload } from "jsonwebtoken";

export interface AccessTokenPayload {
    id: string;
    session_id: string;
    role: "USER" | "ADMIN";
}
export interface DecodedAccessToken
    extends DefaultJwtPayload, AccessTokenPayload {}

export type TUserId = {
    user_id: string;
};

export type TPaginatedPayload<T, R> = {
    data: T[];
    limit: number;
    mapper: (data: T) => R;
};

export type FilterListQuery = {
    ending_before?: string;
    limit: string;
};

export type GetProductsPayload = {
    type: "all" | "featured";
    ending_before?: bigint;
    limit: number;
};
