import { NextFunction, Request, Response } from "express";
import { TCreateCheckoutSession } from "./checkout.types";
import { CheckoutServices } from "./checkout.services";
import { getUserId } from "../../utils/index.utilities";
import CommonUtilities from "../../execption/CommonUtilities";
import { OK } from "../../constants/errorType.constants";
import { CheckoutUtilities } from "./checkout.utitlities";

export class CheckoutControllers {
    static async createOrderCheckout(
        request: Request<{}, {}, TCreateCheckoutSession, {}>,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const payload = {
                user_id: String(request.user?.id),
                address_id: request.body.address_id,
                payment_method: request.body.payment_method,
            };
            const createdCheckoutSession =
                await CheckoutServices.createCheckoutSession(payload);
            if (createdCheckoutSession) {
                const hydratedBody = CheckoutUtilities.buildCheckoutResposne(
                    createdCheckoutSession,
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
}
