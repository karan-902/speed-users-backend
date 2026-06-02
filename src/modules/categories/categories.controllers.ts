import { NextFunction, Request, Response } from "express";
import { FilterListQuery } from "../../utils/index.types";
import { TCategoryIdParam } from "./categories.types";
import CategoriesServices from "./categories.services";
import CommonUtilities from "../../execption/CommonUtilities";
import { OK } from "../../constants/errorType.constants";
import IndexUtilities from "../../utils/index.utilities";
import { ProductsUtilities } from "../products/product.utilities";
import CategoriesUtilties from "./categories.utilities";

export default class CategoriesControllers {
    static async fetchCategories(
        _request: Request,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const categories = await CategoriesServices.getCategories();
            if (categories) {
                const hydratedBody = categories.map(
                    CategoriesUtilties.builCategoriesResponse,
                );
                CommonUtilities.sendResponse(response, {
                    httpCode: OK,
                    data: hydratedBody,
                });
            }
        } catch (error) {
            next(error);
        }
    }
    static async fetchProductsByCategory(
        request: Request<TCategoryIdParam, {}, {}, FilterListQuery>,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const endingBefore = request.query.ending_before
                ? BigInt(request.query.ending_before)
                : undefined;
            const limit = request.query.limit ? Number(request.query.limit) : 8;
            const products = await CategoriesServices.getProductsByCategories({
                ending_before: endingBefore,
                limit,
                category_id: request.params.category_id,
            });
            if (products) {
                const hydratedBody = IndexUtilities.preparePaginatedResponse({
                    data: products,
                    limit,
                    mapper: ProductsUtilities.buildProductsResponse,
                });
                CommonUtilities.sendResponse(response, {
                    httpCode: OK,
                    data: hydratedBody,
                });
            }
        } catch (error) {
            next(error);
        }
    }
}
