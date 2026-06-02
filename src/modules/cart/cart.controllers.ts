import { type Request, type Response, type NextFunction } from "express";
import CommonUtilities from "../../execption/CommonUtilities";
import { TCartItemQuery, TProductId } from "./cart.types";
import { CartService } from "./cart.services";
import {
    BAD_REQUEST,
    NOT_FOUND,
    OK,
} from "../../constants/errorType.constants";
import { getUserId } from "../../utils/index.utilities";
import { BadRequestExpection } from "../../execption/BadRequestExecption";
import { CartUtilities } from "./cart.utilities";
import {
    ITEM_ADDED_TO_CART_SUCCESS,
    ITEM_REMOVED_FROM_CART_SUCCESS,
} from "./cart.constants";
import { log } from "node:console";

export default class CartController {
    static async createItem(
        request: Request<{}, {}, {}, TCartItemQuery>,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const { product_id, quantity } = request.query;
            if (isNaN(Number(quantity))) {
                throw new BadRequestExpection(BAD_REQUEST, "Invalid quantity ");
            }

            const userId = getUserId(request);

            const item = await CartService.create(
                userId,
                product_id,
                Number(quantity),
            );
            if (!item) {
                CommonUtilities.sendResponse(response, {
                    httpCode: NOT_FOUND,
                    data: null,
                });
                return null;
            }
            const hydratedBody = CartUtilities.buildCartItemResponse(item);
            console.log(response, "RESPONSE");
            CommonUtilities.sendResponse(response, {
                httpCode: OK,
                data: {
                    ...(hydratedBody.warning
                        ? {}
                        : { message: ITEM_ADDED_TO_CART_SUCCESS }),
                    item: hydratedBody,
                },
            });
        } catch (error) {
            // console.log(error, "CONTROLLER ERROR");
            next(error);
        }
    }
    static async fetchCartDetails(
        request: Request,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const cartDetails = await CartService.getDetails({
                user_id: getUserId(request),
            });

            CommonUtilities.sendResponse(response, {
                httpCode: OK,
                data: {
                    total_items: cartDetails?.total_items,
                    grand_total: cartDetails?.grand_total,
                    items: cartDetails?.items.map(
                        CartUtilities.buildCartItemResponse,
                    ),
                },
            });
        } catch (error) {
            next(error);
        }
    }
    static async updateItemQuantity(
        request: Request<{}, {}, {}, TCartItemQuery>,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const { product_id, quantity } = request.query;
            if (isNaN(Number(quantity))) {
                throw new BadRequestExpection(400, "Invalid quantity");
            }
            const updatedItem = await CartService.updateQuantity(
                getUserId(request),
                product_id,
                Number(quantity),
            );
            if (!updatedItem) {
                CommonUtilities.sendResponse(response, {
                    httpCode: OK,
                    data: {},
                });
                return;
            }
            const hydratedBody =
                CartUtilities.buildCartItemResponse(updatedItem);
            CommonUtilities.sendResponse(response, {
                httpCode: OK,
                data: hydratedBody,
            });
        } catch (error) {
            next(error);
        }
    }
    static async remove(
        request: Request<{}, {}, {}, TCartItemQuery>,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const userId = getUserId(request);
            const productId = request.query.product_id;
            const quantity = Number(request.query.quantity);

            const removed = await CartService.delete(
                userId,
                productId,
                quantity,
            );

            CommonUtilities.sendResponse(response, {
                httpCode: OK,
                data: {
                    item: removed,
                    message: ITEM_REMOVED_FROM_CART_SUCCESS,
                },
            });
        } catch (error) {
            next(error);
        }
    }
}
