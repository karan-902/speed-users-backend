import { Router } from "express";
import OrderController from "./orders.controllers";
import { ORDER_CREATE_ROUTE, ORDER_GET_ROUTE } from "./orders.constants";

export default class OrderRouter {
    public router: Router;

    constructor() {
        this.router = Router();
        this.configureRoutes();
    }
    public configureRoutes() {
        this.router.post(
            ORDER_CREATE_ROUTE,
            OrderController.createPaymentSession,
        );
        this.router.get(ORDER_GET_ROUTE, OrderController.fetchOrderedProducts);
    }
}
