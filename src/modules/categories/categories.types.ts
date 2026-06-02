export type TCategoryIdParam = {
    category_id: string;
};

export type ICategoriesResponseData = {
    id: string;
    name: string;
    created_at: bigint;
    updated_at: bigint;
    visibility: boolean | null;
};
export type ICategoriesResponse = {
    id: string;
    name: string;
    created_at: number;
    updated_at: number;
    visibility: boolean | null;
};
