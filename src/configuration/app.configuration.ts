import express, { Router } from "express";
import cors from "cors";
import type { Application } from "express";
import { IndexMiddleware } from "../middlewares/index.middleware";
import { CartRouter } from "../modules/cart/cart.routes";
import { CheckoutRouter } from "../modules/checkout/checkout.routes";
import OrderRouter from "../modules/orders/orders.routes";
import CategoriesRouter from "../modules/categories/categories.routes";
import ProductRouter from "../modules/products/product.routes";
import AddressRouter from "../modules/address/address.routes";
import OrderController from "../modules/orders/orders.controllers";
import { STRIPE_WEBHOOK } from "../modules/orders/orders.constants";

export class App {
    public app: Application;
    constructor() {
        this.app = express();
        this.intializeRoutes();
    }
    public intializeRoutes() {
        // Must be before express.json() so Stripe receives raw Buffer
        this.app.post(
            STRIPE_WEBHOOK,
            express.raw({ type: "application/json" }),
            OrderController.stripeWebhook,
        );
        this.app.use(express.json());
        this.app.use(cors({
            origin: ["http://localhost:5173", "http://localhost:5174"],
            credentials: true,
        }));
        this.app.use(express.urlencoded({ extended: true }));

        // Public routes
        this.app.use("/", new ProductRouter().router);
        this.app.use("/", new CategoriesRouter().router);
        // Private routes
        this.app.use(IndexMiddleware.authenticate);
        this.app.use("/", new AddressRouter().router);
        this.app.use("/", new CartRouter().router);
        this.app.use("/", new CheckoutRouter().router);
        this.app.use("/", new OrderRouter().router);
        this.app.use(IndexMiddleware.errorHandler);
    }
    public listen(port: number) {
        this.app.listen(port, () => {
            console.log(`server is running on port ${port}`);
        });
    }
}
