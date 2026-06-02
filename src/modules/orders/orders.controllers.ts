import { NextFunction, Request, Response } from "express";

import OrderServices from "./orders.services";
import CommonUtilities from "../../execption/CommonUtilities";
import { OK } from "../../constants/errorType.constants";
import { getUserId } from "../../utils/index.utilities";
import OrderUtilities from "./orders.utilities";

export default class OrderController {
    static async createPaymentSession(
        request: Request<{}, {}, { checkout_session_id: string }, {}>,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const { checkout_session_id } = request.body;
            const paymentIntent = await OrderServices.buildPaymentIntent({
                checkout_session_id,
                user_id: getUserId(request),
            });
            CommonUtilities.sendResponse(response, {
                httpCode: OK,
                data: paymentIntent,
            });
        } catch (error) {
            next(error);
        }
    }
    static async stripeWebhook(
        request: Request,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const signature = request.headers["stripe-signature"] as string;
            await OrderServices.handleStripeWebhook(request.body, signature);
            CommonUtilities.sendResponse(response, {
                httpCode: OK,
                data: null,
            });
        } catch (error) {
            console.error("[webhook] controller error:", error);
            next(error);
        }
    }
    static async fetchOrderedProducts(
        request: Request,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const products = await OrderServices.getOrderedProducts(
                getUserId(request),
            );

            if (products) {
                const { total_orders, total_spend, orders } = products;
                const hydratedBody = {
                    total_orders,
                    total_spend,
                    orders: orders.map(OrderUtilities.buildOrdersResponse),
                };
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
