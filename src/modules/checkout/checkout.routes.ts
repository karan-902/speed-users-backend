import { Router } from "express";
import { CheckoutControllers } from "./checkout.controllers";
import { ORDER_CHECKOUT_ROUTE } from "./checkout.constants";
import { CheckoutValidators } from "./checkout.validator";

export class CheckoutRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.configureRoutes();
    }
    public configureRoutes() {
        this.router.post(
            ORDER_CHECKOUT_ROUTE,
            CheckoutValidators.createOrderCheckoutValidator(),
            CheckoutControllers.createOrderCheckout,
        );
    }
}
