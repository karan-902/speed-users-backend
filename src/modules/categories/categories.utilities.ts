import {
    ICategoriesResponse,
    ICategoriesResponseData,
} from "./categories.types";

export default class CategoriesUtilties {
    static builCategoriesResponse(
        data: ICategoriesResponseData,
    ): ICategoriesResponse {
        const { created_at, updated_at, ...rest } = data;
        return {
            ...rest,
            created_at: Number(created_at),
            updated_at: Number(updated_at),
        };
    }
}
