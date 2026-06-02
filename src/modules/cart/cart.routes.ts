import { Router } from "express";
import CartController from "./cart.controllers";
import { CART_COMMON_ROUTE } from "./cart.constants";
import { CartValidator } from "./cart.validators";
import { PRODUCT_ID } from "../../constants/index.constants";

export class CartRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.intializeRoutes();
    }
    public intializeRoutes() {
        this.router.post(
            CART_COMMON_ROUTE,
            CartValidator.CartValidator(),
            CartController.createItem,
        );
        this.router.get(CART_COMMON_ROUTE, CartController.fetchCartDetails);
        this.router.put(
            CART_COMMON_ROUTE,
            CartValidator.CartValidator(),
            CartController.updateItemQuantity,
        );
        this.router.delete(CART_COMMON_ROUTE, CartController.remove);
    }
}
