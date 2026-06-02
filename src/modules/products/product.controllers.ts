import { NextFunction, Request, Response } from "express";
import ProductServices from "./product.services";
import CommonUtilities from "../../execption/CommonUtilities";
import { NOT_FOUND, OK } from "../../constants/errorType.constants";
import IndexUtilities from "../../utils/index.utilities";
import { ProductsUtilities } from "./product.utilities";
import { ProductFilterQuery } from "./product.types";

class ProductsControllers {
    async fetchProductById(
        request: Request<{}, {}, {}, { id: string }>,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const { id } = request.query;
            const product = await ProductServices.getProductById({
                product_id: String(id),
            });
            if (product) {
                const hydratedBody =
                    ProductsUtilities.buildProductResponse(product);
                CommonUtilities.sendResponse(response, {
                    httpCode: OK,
                    data: hydratedBody,
                });
            }
        } catch (error) {
            next(error);
        }
    }
    async fetchProducts(
        request: Request<{}, {}, {}, ProductFilterQuery>,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const {
                ending_before,
                limit,
                type,
                search,
                min_price,
                max_price,
                category_id,
                in_stock,
            } = request.query;
            const responseLimit = limit ? Number(limit) : 8;
            const products = await ProductServices.getProducts({
                limit: responseLimit,
                ending_before: ending_before
                    ? BigInt(ending_before)
                    : undefined,
                type,
                search,
                min_price:
                    min_price !== undefined ? Number(min_price) : undefined,
                max_price:
                    max_price !== undefined ? Number(max_price) : undefined,
                category_id,
                in_stock:
                    in_stock !== undefined ? in_stock === "true" : undefined,
            });
            console.log(products);
            if (products) {
                const hydratedBody = IndexUtilities.preparePaginatedResponse({
                    data: products,
                    limit: responseLimit,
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

export default new ProductsControllers();
